import { describe, expect, it } from "vitest";
import { AutoRunner, buildAutoSteps, type AutoActuators } from "./autonomous";

function actuators(overrides: Partial<AutoActuators> = {}) {
  const state = { pose: { x: 0, y: 0, heading: 0 }, ready: false, hopper: 2, aim: [] as number[], launches: 0 };
  const robot: AutoActuators = {
    pose: () => state.pose,
    drivetrain: () => "tank",
    flywheelReady: () => state.ready,
    setAim: (speed, pitch) => state.aim.push(speed, pitch),
    launchAll: () => { state.launches++; return true; },
    hopperCount: () => state.hopper,
    ...overrides,
    cancelBurst: overrides.cancelBurst ?? (() => undefined),
  };
  return { state, robot };
}

describe("execução dos autônomos", () => {
  it("dirige um robô tanque sem depender de comando de deslocamento lateral", () => {
    const runner = new AutoRunner([{ kind: "goTo", x: 0, y: 24, heading: 0 }]);
    const { robot } = actuators();
    const drive = runner.update(1 / 60, robot);
    expect(drive.forward).toBeGreaterThan(0);
    expect(drive.strafe).toBe(0);
    expect(drive.turn).toBeGreaterThan(0);
  });

  it("só inicia a rajada após o flywheel atingir a velocidade alvo", () => {
    const runner = new AutoRunner([
      { kind: "aim", speed: 7, pitchDeg: 44 },
      { kind: "launchAll", timeoutS: 5 },
    ]);
    const { robot, state } = actuators();
    runner.update(0.1, robot);
    expect(state.aim).toEqual([7, 44]);
    expect(state.launches).toBe(0);
    state.ready = true;
    runner.update(0.1, robot);
    runner.update(0.1, robot);
    expect(state.launches).toBe(1);
  });

  it("conclui os três programas automáticos nas largadas vermelha e azul", () => {
    const dt = 1 / 60;
    for (const alliance of ["red", "blue"] as const) {
      const start = alliance === "red" ? { x: -63, y: -48, heading: 0 } : { x: 63, y: 48, heading: Math.PI };
      for (const program of ["leave", "leavePark", "scorePreload"] as const) {
        const runner = new AutoRunner(buildAutoSteps(program, alliance, { forward: 6.5, z: 11 }, start));
        const pose = { ...start };
        let remaining = 4;
        const robot: AutoActuators = {
          pose: () => pose,
          drivetrain: () => "tank",
          flywheelReady: () => true,
          setAim: () => undefined,
          launchAll: () => { remaining = 0; return true; },
          cancelBurst: () => undefined,
          hopperCount: () => remaining,
        };
        for (let frame = 0; frame < 1800 && !runner.done; frame++) {
          const command = runner.update(dt, robot);
          const heading = pose.heading;
          const speedInPerSecond = command.forward * 55;
          pose.x += Math.cos(heading) * speedInPerSecond * dt;
          pose.y += Math.sin(heading) * speedInPerSecond * dt;
          pose.heading += command.turn * 3.2 * dt;
        }
        expect(runner.done, `${alliance} · ${program}`).toBe(true);
      }
    }
  });
});
