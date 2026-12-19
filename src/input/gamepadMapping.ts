// Buzz Simulator — Criado por Lucas Hochmann Rosa (https://github.com/lucas-h-rosa), em parceria com WestSharksFTC #24823.

export type FaceButton = "a" | "b" | "x" | "y";

const STANDARD_FACE_BUTTONS: Record<FaceButton, number> = { a: 0, b: 1, x: 2, y: 3 };
const GENERIC_FACE_BUTTONS: Record<FaceButton, number> = { a: 2, b: 1, x: 3, y: 0 };

const axisBaselines = new Map<string, number[]>();

export function faceButtonIndex(pad: Gamepad, button: FaceButton): number {
  return (pad.mapping === "standard" ? STANDARD_FACE_BUTTONS : GENERIC_FACE_BUTTONS)[button];
}

export function faceButtonPressed(pad: Gamepad, button: FaceButton): boolean {
  return !!pad.buttons[faceButtonIndex(pad, button)]?.pressed;
}

export function rightStickAxes(pad: Gamepad): { x: number; y: number } {
  const axes = Array.from(pad.axes);
  if (pad.mapping === "standard") return { x: axes[2] ?? 0, y: axes[3] ?? 0 };

  const key = `${pad.index}:${pad.id}`;
  let baseline = axisBaselines.get(key);
  if (!baseline) {
    baseline = axes.map((value) => Math.abs(value) > 0.95 ? Math.sign(value) : value);
    axisBaselines.set(key, baseline);
  }

  // Alguns controles USB genéricos publicam o eixo horizontal do analógico direito como eixo 4 ou 5.
  const candidates = [2, 4, 5].filter((index) => index < axes.length);
  const xIndex = candidates.reduce((best, index) => {
    const movement = Math.abs(axes[index] - (baseline?.[index] ?? 0));
    const bestMovement = Math.abs(axes[best] - (baseline?.[best] ?? 0));
    return movement > bestMovement ? index : best;
  }, candidates[0] ?? 2);
  return { x: axes[xIndex] ?? 0, y: axes[3] ?? 0 };
}

export function resetGamepadCalibration(): void {
  axisBaselines.clear();
}
