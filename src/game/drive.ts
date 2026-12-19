// Buzz Simulator — Criado por Lucas Hochmann Rosa (https://github.com/lucas-h-rosa), em parceria com WestSharksFTC #24823.

export interface DriveVector {
  forward: number;
  strafe: number;
  turn: number;
}

/** Transforma o stick em referencial do robô ou no eixo de ataque da aliança escolhida. */
export function orientDrive(
  command: DriveVector,
  robotHeading: number,
  alliance: "red" | "blue",
  fieldOriented: boolean,
): DriveVector {
  if (!fieldOriented) return command;
  const allianceHeading = alliance === "red" ? 0 : Math.PI;
  const fieldX = command.forward * Math.cos(allianceHeading) - command.strafe * Math.sin(allianceHeading);
  const fieldY = command.forward * Math.sin(allianceHeading) + command.strafe * Math.cos(allianceHeading);
  return {
    forward: fieldX * Math.cos(robotHeading) + fieldY * Math.sin(robotHeading),
    strafe: -fieldX * Math.sin(robotHeading) + fieldY * Math.cos(robotHeading),
    turn: command.turn,
  };
}
