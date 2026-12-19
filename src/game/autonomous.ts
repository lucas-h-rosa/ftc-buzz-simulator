// Buzz Simulator — Criado por Lucas Hochmann Rosa (https://github.com/lucas-h-rosa), em parceria com WestSharksFTC #24823.
// Autônomos de exemplo, escritos como "passos".
import { FIELD, HIVE } from "../sim/geometry";
import type { DriveCommand } from "../sim/robot";
import { MAX_LAUNCH_SPEED_MPS } from "../config/robotDefaults";

export type AutoProgramId = "none" | "leave" | "leavePark" | "scorePreload";

export const AUTO_PROGRAMS: Record<AutoProgramId, { label: string; description: string }> = {
  none: { label: "Nenhum", description: "O robô fica parado no AUTO." },
  leave: { label: "Sair da parede", description: "Garante o LEAVE (3 pontos)." },
  leavePark: { label: "Sair e estacionar", description: "LEAVE + PARK na LOADING ZONE (8 pontos)." },
  scorePreload: {
    label: "Lançar na HIVE e estacionar",
    description: "Lança os 4 POLLEN pré-carregados na CELL de cima e estaciona.",
  },
};

export type AutoStep =
  | { kind: "goTo"; x: number; y: number; heading: number; maxPower?: number; timeoutS?: number }
  | { kind: "aim"; speed: number; pitchDeg: number }
  | { kind: "launchAll"; timeoutS: number }
  | { kind: "wait"; seconds: number };

/** Pose inicial padrão do robô vermelho 1 (G304: no próprio lado, tocando a parede, fora da LOADING ZONE). */
export const RED_START = { x: -63, y: -48, heading: 0 };

const LAUNCH_EXIT = { forward: 6.5, z: 15 };

/** Ângulo nominal aproximado do lançador, calibrado pela referência do robô real. */
export const LAUNCH_TANGENT_PITCH_DEG = 20;

/**
 * Calcula velocidade e ângulo para o elemento chegar ao alvo no ponto mais alto da trajetória
 * (entra quase na horizontal pela abertura da CELL). Física de projétil sem arrasto.
 */
export function solveApexLaunch(horizontalIn: number, riseIn: number): { speed: number; pitchDeg: number } {
  const g = 9.81;
  const d = horizontalIn * 0.0254;
  const h = Math.max(0.05, riseIn * 0.0254);
  const vy = Math.sqrt(2 * g * h);
  const t = vy / g;
  const vx = d / t;
  return { speed: Math.hypot(vx, vy), pitchDeg: (Math.atan2(vy, vx) * 180) / Math.PI };
}

/** Resolve a velocidade balística para um ângulo fornecido; o padrão acompanha o lançador real. */
export function solveFixedAngleLaunch(horizontalIn: number, riseIn: number, pitchDeg = LAUNCH_TANGENT_PITCH_DEG): { speed: number; pitchDeg: number } {
  const g = 9.81;
  const d = Math.max(0.05, horizontalIn * 0.0254);
  const h = riseIn * 0.0254;
  const angle = (pitchDeg * Math.PI) / 180;
  const cos = Math.cos(angle);
  const denominator = 2 * cos * cos * (d * Math.tan(angle) - h);
  if (denominator <= 1e-6) return { speed: 25, pitchDeg };
  return { speed: Math.min(25, Math.max(2, Math.sqrt((g * d * d) / denominator))), pitchDeg };
}

export function hiveOpeningTarget(alliance: "red" | "blue", upSide: 1 | -1) {
  const tilt = (HIVE.tiltDeg * Math.PI) / 180;
  // A entrada fica na extremidade externa da CELL; mirar no lado interno acertava a parede de fechamento.
  const openingY = HIVE.cellInnerY + HIVE.cellDepth - 0.6;
  const openingZ = HIVE.cellBottomZ + 2.2;
  const targetY = upSide * (openingY * Math.cos(tilt) - openingZ * Math.sin(tilt));
  const targetZ = openingY * Math.sin(tilt) + openingZ * Math.cos(tilt) + HIVE.pivotHeight;
  return { x: HIVE.centerX[alliance], y: targetY, z: targetZ };
}

/** Mantém o ângulo nominal do robô e ajusta a trajetória para alcançar a abertura da HIVE. */
export function solveAutomaticLaunch(horizontalIn: number, riseIn: number): { speed: number; pitchDeg: number } {
  const g = 9.81;
  const d = Math.max(0.05, horizontalIn * 0.0254);
  const h = riseIn * 0.0254;
  const tangentPitchDeg = LAUNCH_TANGENT_PITCH_DEG;
  const fixedAngle = (tangentPitchDeg * Math.PI) / 180;
  const fixedDenominator = 2 * Math.cos(fixedAngle) ** 2 * (d * Math.tan(fixedAngle) - h);
  if (fixedDenominator > 1e-5) {
    const fixedSpeed = Math.sqrt((g * d * d) / fixedDenominator);
    if (fixedSpeed <= MAX_LAUNCH_SPEED_MPS) return { speed: Math.max(1.5, fixedSpeed), pitchDeg: tangentPitchDeg };
  }
  const minimumAngle = Math.atan2(Math.max(0, h), d);
  const angle = Math.min((68 * Math.PI) / 180, Math.max((tangentPitchDeg * Math.PI) / 180, minimumAngle + (8 * Math.PI) / 180));
  const denominator = 2 * Math.cos(angle) ** 2 * (d * Math.tan(angle) - h);
  if (denominator <= 1e-5) return { speed: MAX_LAUNCH_SPEED_MPS, pitchDeg: (angle * 180) / Math.PI };
  return {
    speed: Math.min(MAX_LAUNCH_SPEED_MPS, Math.max(1.5, Math.sqrt((g * d * d) / denominator))),
    pitchDeg: (angle * 180) / Math.PI,
  };
}

/**
 * Onde parar e como mirar para lançar na CELL de cima da HIVE de uma aliança.
 * `upSide` = lado da CELL de cima (-1: abertura virada para a plateia, -y; +1: para o fundo, +y).
 * `exit` = saída do lançador do robô (pol à frente do centro e altura).
 */
export function hiveShot(alliance: "red" | "blue", upSide: 1 | -1, exit: { forward: number; z: number }, standoff = 58) {
  const aperture = hiveOpeningTarget(alliance, upSide);
  const y = upSide * standoff;
  const x = alliance === "red" ? -FIELD.half + 9 : FIELD.half - 9;
  const heading = Math.atan2(aperture.y - y, aperture.x - x);
  const exitX = x + Math.cos(heading) * exit.forward;
  const exitY = y + Math.sin(heading) * exit.forward;
  const range = Math.hypot(aperture.x - exitX, aperture.y - exitY);
  const aim = solveAutomaticLaunch(range, aperture.z - exit.z);
  return { x, y, heading, aim };
}

/** Ajusta velocidade e, se necessário, o ângulo para atingir a abertura a partir da pose real. */
export function hiveAimForPose(
  alliance: "red" | "blue",
  upSide: 1 | -1,
  exit: { forward: number; z: number },
  pose: { x: number; y: number; heading: number },
) {
  const aperture = hiveOpeningTarget(alliance, upSide);
  const heading = Math.atan2(aperture.y - pose.y, aperture.x - pose.x);
  const exitX = pose.x + Math.cos(heading) * exit.forward;
  const exitY = pose.y + Math.sin(heading) * exit.forward;
  const horizontal = Math.hypot(aperture.x - exitX, aperture.y - exitY);
  return { ...solveAutomaticLaunch(horizontal, aperture.z - exit.z), heading, horizontalIn: horizontal };
}

export function buildAutoSteps(
  id: AutoProgramId,
  alliance: "red" | "blue" = "red",
  launchExit = LAUNCH_EXIT,
  startPose: { x: number; y: number; heading: number } = { ...RED_START, y: alliance === "red" ? RED_START.y : -RED_START.y, heading: alliance === "red" ? 0 : Math.PI },
): AutoStep[] {
  const s = alliance === "red" ? 1 : -1;
  const h = alliance === "red" ? 0 : Math.PI;
  const startY = startPose.y;
  const park: AutoStep[] = [
    { kind: "goTo", x: s * -45, y: s * -50, heading: h },
    // centro em x = -55: o robô fica parcialmente na LOADING ZONE sem tocar a parede (LEAVE continua valendo)
    { kind: "goTo", x: s * -55, y: s * 34, heading: h },
  ];
  switch (id) {
    case "none":
      return [];
    case "leave":
      return [{ kind: "goTo", x: s * -50, y: startY, heading: h }];
    case "leavePark":
      return [{ kind: "goTo", x: s * -55, y: startY, heading: h }, ...park.slice(1)];
    case "scorePreload": {
      // CELL de cima da HIVE vermelha começa em -y; da azul em +y.
      const shot = hiveShot(alliance, alliance === "red" ? -1 : 1, launchExit);
      const aim = shot.aim;
      return [
        { kind: "goTo", x: s * -50, y: startY, heading: h },
        { kind: "goTo", x: shot.x, y: shot.y, heading: shot.heading },
        { kind: "aim", speed: aim.speed, pitchDeg: aim.pitchDeg },
        { kind: "wait", seconds: 0.4 },
        { kind: "launchAll", timeoutS: 4 },
        ...park,
      ];
    }
  }
}

function angleDiff(a: number, b: number): number {
  let d = a - b;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return d;
}

export interface AutoActuators {
  pose(): { x: number; y: number; heading: number };
  drivetrain(): "tank" | "mecanum";
  flywheelReady(): boolean;
  setAim(speed: number, pitchDeg: number): void;
  /** Dispara a rajada do robô (todo o depósito). */
  launchAll(): boolean;
  cancelBurst(): void;
  hopperCount(): number;
}

/** Executa os passos; chamado a cada passo de física durante o AUTO. */
export class AutoRunner {
  private index = 0;
  private timer = 0;

  constructor(private readonly steps: AutoStep[]) {}

  get done(): boolean {
    return this.index >= this.steps.length;
  }

  update(dt: number, robot: AutoActuators): DriveCommand {
    const idle: DriveCommand = { forward: 0, strafe: 0, turn: 0 };
    const step = this.steps[this.index];
    if (!step) return idle;
    const next = () => {
      this.index++;
      this.timer = 0;
    };

    if (step.kind === "goTo") {
      this.timer += dt;
      const pose = robot.pose();
      const ex = step.x - pose.x;
      const ey = step.y - pose.y;
      const dist = Math.hypot(ex, ey);
      const turnErr = angleDiff(step.heading, pose.heading);
      if (dist < 1.5 && Math.abs(turnErr) < 0.05) {
        next();
        return idle;
      }
      if (this.timer >= (step.timeoutS ?? 9)) {
        next();
        return idle;
      }
      if (robot.drivetrain() === "tank") {
        const travelHeading = dist > 1.5 ? Math.atan2(ey, ex) : step.heading;
        const travelError = angleDiff(travelHeading, pose.heading);
        if (dist <= 1.5) return { forward: 0, strafe: 0, turn: Math.max(-1, Math.min(1, turnErr * 2)) };
        const reverse = Math.abs(travelError) > (Math.PI * 2) / 3;
        const steeringError = reverse ? angleDiff(travelHeading + Math.PI, pose.heading) : travelError;
        const alignment = Math.max(0, Math.cos(Math.min(Math.PI / 2, Math.abs(steeringError) * 1.5)));
        const power = Math.min(step.maxPower ?? 0.85, Math.max(0.18, dist / 18 * (step.maxPower ?? 0.85)));
        return { forward: (reverse ? -1 : 1) * power * alignment, strafe: 0, turn: Math.max(-1, Math.min(1, steeringError * 2.2)) };
      }
      const c = Math.cos(pose.heading);
      const s = Math.sin(pose.heading);
      const gain = Math.min(1, dist / 14) * (step.maxPower ?? 0.85);
      const scale = dist > 1e-6 ? gain / dist : 0;
      return {
        forward: (ex * c + ey * s) * scale,
        strafe: (-ex * s + ey * c) * scale,
        turn: Math.max(-1, Math.min(1, turnErr * 1.8)),
      };
    }

    this.timer += dt;
    if (step.kind === "aim") {
      robot.setAim(step.speed, step.pitchDeg);
      if (robot.flywheelReady()) next();
    } else if (step.kind === "wait") {
      if (this.timer >= step.seconds) next();
    } else if (step.kind === "launchAll") {
      if (this.timer <= dt) robot.launchAll();
      if (robot.hopperCount() === 0) next();
      else if (this.timer >= step.timeoutS) {
        robot.cancelBurst();
        next();
      }
    }
    return idle;
  }
}
