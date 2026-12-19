// Buzz Simulator — Criado por Lucas Hochmann Rosa (https://github.com/lucas-h-rosa), em parceria com WestSharksFTC #24823.
import { describe, expect, it } from "vitest";
import { hiveAimForPose, hiveOpeningTarget, hiveShot, LAUNCH_TANGENT_PITCH_DEG, solveApexLaunch, solveAutomaticLaunch, solveFixedAngleLaunch } from "./autonomous";
import { TipLogic } from "../sim/hive";
import { MAX_LAUNCH_SPEED_MPS } from "../config/robotDefaults";

describe("lançamento até o ápice", () => {
  it("chega à altura e à distância pedidas", () => {
    const { speed, pitchDeg } = solveApexLaunch(36, 44);
    const pitch = (pitchDeg * Math.PI) / 180;
    const vx = speed * Math.cos(pitch);
    const vy = speed * Math.sin(pitch);
    const t = vy / 9.81;
    expect(vx * t).toBeCloseTo(36 * 0.0254, 4);
    expect((vy * vy) / (2 * 9.81)).toBeCloseTo(44 * 0.0254, 4);
  });
});

describe("lançamento com ângulo fixo", () => {
  it("usa o ângulo nominal de 20 graus e alcança um alvo balístico possível", () => {
    const { speed, pitchDeg } = solveFixedAngleLaunch(90, 18);
    const angle = (pitchDeg * Math.PI) / 180;
    const distance = 90 * 0.0254;
    const rise = 18 * 0.0254;
    const t = distance / (speed * Math.cos(angle));
    expect(pitchDeg).toBe(LAUNCH_TANGENT_PITCH_DEG);
    expect(speed).toBeGreaterThan(2);
    expect(speed * Math.sin(angle) * t - 0.5 * 9.81 * t * t).toBeCloseTo(rise, 3);
  });

  it("calcula velocidade válida para alvos em distâncias diferentes", () => {
    for (const distanceIn of [70, 110]) {
      const { speed, pitchDeg } = solveFixedAngleLaunch(distanceIn, 18);
      const angle = (pitchDeg * Math.PI) / 180;
      const distance = distanceIn * 0.0254;
      const rise = 18 * 0.0254;
      const time = distance / (speed * Math.cos(angle));
      expect(speed).toBeGreaterThan(0);
      expect(speed * Math.sin(angle) * time - 0.5 * 9.81 * time * time).toBeCloseTo(rise, 3);
    }
  });

  it("calcula trajetórias até a abertura para os dois lados e as duas posições da HIVE", () => {
    for (const alliance of ["red", "blue"] as const) {
      for (const upSide of [-1, 1] as const) {
        const exit = { forward: 6.5, z: 11 };
        const shot = hiveShot(alliance, upSide, exit);
        const target = hiveOpeningTarget(alliance, upSide);
        const exitX = shot.x + Math.cos(shot.heading) * exit.forward;
        const exitY = shot.y + Math.sin(shot.heading) * exit.forward;
        const distance = Math.hypot(target.x - exitX, target.y - exitY) * 0.0254;
        const rise = (target.z - exit.z) * 0.0254;
        const angle = (shot.aim.pitchDeg * Math.PI) / 180;
        const time = distance / (shot.aim.speed * Math.cos(angle));
        expect(shot.aim.speed).toBeLessThanOrEqual(MAX_LAUNCH_SPEED_MPS);
        expect(shot.aim.speed * Math.sin(angle) * time - 0.5 * 9.81 * time * time).toBeCloseTo(rise, 3);
      }
    }
  });

  it("resolve mira balística e velocidade a partir da pose real, inclusive em distância curta", () => {
    const exit = { forward: 6.5, z: 15 };
    const near = hiveShot("red", -1, exit, 58);
    const far = hiveShot("red", -1, exit, 63);
    const nearAim = hiveAimForPose("red", -1, exit, { x: near.x, y: near.y, heading: near.heading });
    const farAim = hiveAimForPose("red", -1, exit, { x: far.x, y: far.y, heading: far.heading });
    const target = hiveOpeningTarget("red", -1);
    for (const aim of [nearAim, farAim]) {
      const angle = (aim.pitchDeg * Math.PI) / 180;
      const distance = aim.horizontalIn * 0.0254;
      const rise = (target.z - exit.z) * 0.0254;
      const time = distance / (aim.speed * Math.cos(angle));
      expect(aim.speed).toBeGreaterThan(1.5);
      expect(aim.speed * Math.sin(angle) * time - 0.5 * 9.81 * time * time).toBeCloseTo(rise, 3);
    }
    expect(farAim.speed).toBeGreaterThan(nearAim.speed);
    expect(solveAutomaticLaunch(24, 38).pitchDeg).toBeGreaterThan(LAUNCH_TANGENT_PITCH_DEG);
  });

});

describe("HIVE biestável (lógica de TIP)", () => {
  it("só vira quando a massa na CELL de cima passa do limiar, e troca o lado", () => {
    const logic = new TipLogic(1, 0.09, 0.5);
    expect(logic.step(0.01, 0.075)).toBe(false);
    expect(logic.tipping).toBe(false);
    logic.step(0.01, 0.09);
    expect(logic.tipping).toBe(true);
    let tipped = false;
    for (let i = 0; i < 60 && !tipped; i++) tipped = logic.step(0.01, 0);
    expect(tipped).toBe(true);
    expect(logic.upSide).toBe(-1);
    expect(logic.angle).toBeCloseTo((-30 * Math.PI) / 180, 6);
  });
});
