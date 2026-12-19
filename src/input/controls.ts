// Buzz Simulator — Criado por Lucas Hochmann Rosa (https://github.com/lucas-h-rosa), em parceria com WestSharksFTC #24823.
// Entrada unificada: teclado, gamepad (mapeamento "standard") e toque (tablet/Chromebook).
import { faceButtonIndex, rightStickAxes } from "./gamepadMapping";

/** Entrada do segundo piloto local, independente da aliança escolhida. */
export interface SecondPlayerState {
  forward: number;
  strafe: number;
  turn: number;
  intakeReverse: boolean;
  launch: boolean;
  place: boolean;
  cameraYaw: number;
  cameraPitch: number;
}

export interface ControlState {
  /** Eixos do stick esquerdo: x = direita, y = frente. A partida aplica a orientação da aliança. */
  moveX: number;
  moveY: number;
  turn: number;
  intakeReverse: boolean;
  launch: boolean;
  place: boolean;
  nectar: boolean;
  camera: boolean;
  pause: boolean;
  restart: boolean;
  /** Ajuste da câmera do robô pelo analógico direito (-1..1): guinada (com R3) e inclinação. */
  cameraYaw: number;
  cameraPitch: number;
  /** Alterna o modo do placar (transmissão → piloto → oculto). */
  overlayMode: boolean;
}

const ACTION_KEYS = {
  launch: ["KeyF"],
  place: ["KeyG"],
  nectar: ["KeyN"],
  camera: ["KeyC"],
  pause: ["Escape", "KeyP"],
  restart: ["KeyR"],
  overlayMode: ["KeyV"],
} as const;

type EdgeAction = keyof typeof ACTION_KEYS;

const DEADZONE = 0.12;

function dz(v: number): number {
  return Math.abs(v) < DEADZONE ? 0 : (v - Math.sign(v) * DEADZONE) / (1 - DEADZONE);
}

export class Controls {
  private readonly down = new Set<string>();
  private readonly pressed = new Set<string>();
  private prevPad: boolean[] = [];
  private prevPad2: boolean[] = [];
  private touch = { moveX: 0, moveY: 0, turn: 0, held: new Set<string>(), edges: new Set<EdgeAction>() };
  private readonly cleanup: Array<() => void> = [];

  constructor() {
    const onDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (!this.down.has(e.code)) this.pressed.add(e.code);
      this.down.add(e.code);
      if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) e.preventDefault();
    };
    const onUp = (e: KeyboardEvent) => this.down.delete(e.code);
    const onBlur = () => this.down.clear();
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    this.cleanup.push(() => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    });
  }

  /** Liga os controles de toque a elementos da tela (joysticks e botões). */
  bindTouch(root: HTMLElement): void {
    const stick = (el: HTMLElement, onMove: (x: number, y: number) => void) => {
      const knob = el.querySelector<HTMLElement>(".knob");
      let id: number | null = null;
      const update = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        let x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        let y = -(e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        const len = Math.hypot(x, y);
        if (len > 1) {
          x /= len;
          y /= len;
        }
        onMove(x, y);
        if (knob) knob.style.transform = `translate(${x * 35}%, ${-y * 35}%)`;
      };
      el.addEventListener("pointerdown", (e) => {
        id = e.pointerId;
        el.setPointerCapture(e.pointerId);
        update(e);
      });
      el.addEventListener("pointermove", (e) => e.pointerId === id && update(e));
      const end = (e: PointerEvent) => {
        if (e.pointerId !== id) return;
        id = null;
        onMove(0, 0);
        if (knob) knob.style.transform = "";
      };
      el.addEventListener("pointerup", end);
      el.addEventListener("pointercancel", end);
    };
    const move = root.querySelector<HTMLElement>("[data-stick=move]");
    const turn = root.querySelector<HTMLElement>("[data-stick=turn]");
    if (move) stick(move, (x, y) => ((this.touch.moveX = x), (this.touch.moveY = y)));
    if (turn) stick(turn, (x) => (this.touch.turn = -x));

    root.querySelectorAll<HTMLElement>("[data-action]").forEach((btn) => {
      const action = btn.dataset.action!;
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (action === "intakeReverse") this.touch.held.add(action);
        else this.touch.edges.add(action as EdgeAction);
      });
      const release = () => this.touch.held.delete(action);
      btn.addEventListener("pointerup", release);
      btn.addEventListener("pointercancel", release);
      btn.addEventListener("pointerleave", release);
    });
  }

  /**
   * 2º jogador: setas deslocam, J/L giram, O/X segura o intake reverso, Y lança, U aciona a FLOWER.
   * Chamar antes de `poll()`, que limpa as teclas recém-apertadas.
   */
  pollSecond(): SecondPlayerState {
    const key = (code: string) => this.down.has(code);
    const state: SecondPlayerState = {
      forward: (key("ArrowUp") || key("KeyI") ? 1 : 0) - (key("ArrowDown") || key("KeyK") ? 1 : 0),
      strafe: (key("ArrowLeft") ? 1 : 0) - (key("ArrowRight") ? 1 : 0),
      turn: (key("KeyJ") ? 1 : 0) - (key("KeyL") ? 1 : 0),
      intakeReverse: this.down.has("KeyO"),
      launch: this.pressed.has("KeyY"),
      place: this.pressed.has("KeyU"),
      cameraYaw: 0,
      cameraPitch: 0,
    };
    const pads = typeof navigator.getGamepads === "function" ? navigator.getGamepads() : [];
    const pad = pads[1];
    if (pad) {
      const b = (i: number) => !!pad.buttons[i]?.pressed;
      const padEdge = (i: number) => b(i) && !this.prevPad2[i];
      const right = rightStickAxes(pad);
      state.forward += -dz(pad.axes[1] ?? 0);
      state.strafe += -dz(pad.axes[0] ?? 0);
      if (b(11)) {
        state.cameraYaw = -dz(right.x);
        state.cameraPitch = -dz(right.y);
      } else {
        state.turn += -dz(right.x);
      }
      state.intakeReverse ||= !!pad.buttons[faceButtonIndex(pad, "x")]?.pressed;
      state.launch ||= padEdge(faceButtonIndex(pad, "b"));
      state.place ||= padEdge(5);
      this.prevPad2 = pad.buttons.map((x) => x.pressed);
    }
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    state.forward = clamp(state.forward);
    state.strafe = clamp(state.strafe);
    state.turn = clamp(state.turn);
    return state;
  }

  /** Lê o estado do quadro atual. As ações "de toque único" valem só uma vez. */
  poll(): ControlState {
    const key = (code: string) => this.down.has(code);
    const edge = (a: EdgeAction) => ACTION_KEYS[a].some((c) => this.pressed.has(c)) || this.touch.edges.has(a);

    let moveX = (key("KeyD") ? 1 : 0) - (key("KeyA") ? 1 : 0) + this.touch.moveX;
    let moveY = (key("KeyW") ? 1 : 0) - (key("KeyS") ? 1 : 0) + this.touch.moveY;
    let turn = (key("KeyQ") ? 1 : 0) - (key("KeyE") ? 1 : 0) + this.touch.turn;

    const state: ControlState = {
      moveX: 0,
      moveY: 0,
      turn: 0,
      intakeReverse: key("KeyX") || this.touch.held.has("intakeReverse"),
      launch: edge("launch"),
      place: edge("place"),
      nectar: edge("nectar"),
      camera: edge("camera"),
      pause: edge("pause"),
      restart: edge("restart"),
      overlayMode: edge("overlayMode"),
      cameraYaw: 0,
      cameraPitch: 0,
    };

    // O intake fica ativo; X o reverte enquanto pressionado e B dispara.
    const pads = typeof navigator.getGamepads === "function" ? navigator.getGamepads() : [];
    const pad = pads[0];
    if (pad) {
      const b = (i: number) => !!pad.buttons[i]?.pressed;
      const padEdge = (i: number) => b(i) && !this.prevPad[i];
      const right = rightStickAxes(pad);
      moveX += dz(pad.axes[0] ?? 0);
      moveY += -dz(pad.axes[1] ?? 0);
      // O eixo horizontal também controla a guinada da câmera ao segurar R3.
      if (b(11)) state.cameraYaw = -dz(right.x);
      else turn += -dz(right.x);
      state.cameraPitch = dz(right.y);
      state.intakeReverse ||= !!pad.buttons[faceButtonIndex(pad, "x")]?.pressed;
      state.launch ||= padEdge(faceButtonIndex(pad, "b"));
      state.place ||= padEdge(5);
      state.nectar ||= padEdge(faceButtonIndex(pad, "y"));
      state.camera ||= padEdge(8);
      state.pause ||= padEdge(9);
      this.prevPad = pad.buttons.map((x) => x.pressed);
    }

    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    state.moveX = clamp(moveX);
    state.moveY = clamp(moveY);
    state.turn = clamp(turn);

    this.pressed.clear();
    this.touch.edges.clear();
    return state;
  }

  dispose(): void {
    this.cleanup.forEach((fn) => fn());
  }
}
