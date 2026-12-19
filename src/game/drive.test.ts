// Buzz Simulator — Criado por Lucas Hochmann Rosa (https://github.com/lucas-h-rosa), em parceria com WestSharksFTC #24823.
import { describe, expect, it } from "vitest";
import { orientDrive } from "./drive";

describe("direção por aliança", () => {
  it("mantém o avanço de cada piloto voltado para dentro do campo", () => {
    expect(orientDrive({ forward: 1, strafe: 0, turn: 0.2 }, 0, "red", true).forward).toBeCloseTo(1);
    expect(orientDrive({ forward: 1, strafe: 0, turn: 0.2 }, Math.PI, "blue", true).forward).toBeCloseTo(1);
  });

  it("compensa o giro do robô sem mudar a referência da aliança", () => {
    const command = orientDrive({ forward: 1, strafe: 0, turn: 0 }, Math.PI / 2, "red", true);
    expect(command.forward).toBeCloseTo(0);
    expect(command.strafe).toBeCloseTo(-1);
  });

  it("mantém os eixos relativos ao robô quando field-oriented está desativado", () => {
    expect(orientDrive({ forward: 0.4, strafe: -0.7, turn: 1 }, 1.2, "blue", false)).toEqual({ forward: 0.4, strafe: -0.7, turn: 1 });
  });
});
