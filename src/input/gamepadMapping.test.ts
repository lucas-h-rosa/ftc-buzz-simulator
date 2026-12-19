import { afterEach, describe, expect, it } from "vitest";
import { faceButtonIndex, faceButtonPressed, resetGamepadCalibration, rightStickAxes } from "./gamepadMapping";

function mockPad(overrides: Partial<Gamepad> = {}): Gamepad {
  return {
    id: "USB Gamepad (Vendor: 0810 Product: 0001)", index: 0, connected: true, mapping: "",
    axes: [0, 0, 0, 0, 0, 0],
    buttons: Array.from({ length: 16 }, () => ({ pressed: false, touched: false, value: 0 } as GamepadButton)),
    timestamp: 0, ...overrides,
  } as Gamepad;
}

describe("gamepad mapping", () => {
  afterEach(resetGamepadCalibration);

  it("normalizes the face buttons of the reported generic USB controller", () => {
    const pad = mockPad();
    expect(faceButtonIndex(pad, "a")).toBe(2);
    expect(faceButtonIndex(pad, "b")).toBe(1);
    expect(faceButtonIndex(pad, "x")).toBe(3);
    expect(faceButtonIndex(pad, "y")).toBe(0);
  });

  it("keeps standard mapping for browsers that identify an XInput-compatible pad", () => {
    const pad = mockPad({ mapping: "standard" });
    expect(faceButtonIndex(pad, "a")).toBe(0);
    expect(faceButtonIndex(pad, "x")).toBe(2);
    expect(faceButtonIndex(pad, "y")).toBe(3);
  });

  it("reads the right-stick horizontal axis from a generic pad's alternate axis", () => {
    const axes = [0, 0, 0, 0, 0, 0];
    const pad = mockPad({ axes });
    expect(rightStickAxes(pad)).toEqual({ x: 0, y: 0 });
    axes[5] = -0.8;
    expect(rightStickAxes(pad)).toEqual({ x: -0.8, y: 0 });
  });

  it("uses the same physical button index as the control-test display", () => {
    const buttons = Array.from({ length: 16 }, () => ({ pressed: false, touched: false, value: 0 } as GamepadButton));
    buttons[0] = { pressed: true, touched: true, value: 1 };
    expect(faceButtonPressed(mockPad({ buttons }), "y")).toBe(true);
  });
});
