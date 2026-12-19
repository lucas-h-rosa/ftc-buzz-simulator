// Buzz Simulator — Criado por Lucas Hochmann Rosa (https://github.com/lucas-h-rosa), em parceria com WestSharksFTC #24823.
import { faceButtonPressed, rightStickAxes, type FaceButton } from "../input/gamepadMapping";

const padMarkup = (player: 1 | 2) => `
  <article class="control-test-card" data-player="${player}">
    <header><div><span>CONTROLE ${player}</span><h3>Jogador ${player}</h3></div><strong data-status>Conecte o controle ${player}</strong></header>
    <svg class="gamepad-visual" viewBox="0 0 440 250" role="img" aria-label="Animação do controle do jogador ${player}">
      <defs>
        <linearGradient id="pad-body-${player}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#454b56"/><stop offset=".55" stop-color="#292e37"/><stop offset="1" stop-color="#1a1d23"/></linearGradient>
        <linearGradient id="pad-stick-${player}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#828b98"/><stop offset="1" stop-color="#343a44"/></linearGradient>
        <filter id="pad-shadow-${player}" x="-20%" y="-25%" width="140%" height="160%"><feDropShadow dx="0" dy="9" stdDeviation="7" flood-color="#000" flood-opacity=".42"/></filter>
      </defs>
      <path class="pad-shell" filter="url(#pad-shadow-${player})" d="M121 35 Q92 31 78 61 L37 161 Q28 183 41 199 Q53 213 72 203 L126 174 Q145 164 166 164 H274 Q295 164 314 174 L368 203 Q387 213 399 199 Q412 183 403 161 L362 61 Q348 31 319 35 Q290 39 272 48 H168 Q150 39 121 35 Z"/>
      <path class="pad-seam" d="M91 64 Q116 51 145 58 H295 Q324 51 349 64"/>
      <rect class="shoulder" x="104" y="26" width="92" height="15" rx="7"/><rect class="shoulder" x="244" y="26" width="92" height="15" rx="7"/>
      <rect class="trigger" x="112" y="16" width="72" height="10" rx="5"/><rect class="trigger" x="256" y="16" width="72" height="10" rx="5"/>
      <rect class="touchpad" x="180" y="58" width="80" height="31" rx="9"/><circle class="center-dot" cx="220" cy="73" r="3"/>
      <circle class="stick-base" cx="154" cy="124" r="31"/><circle class="stick-knob" data-stick="left" cx="154" cy="124" r="18"/>
      <circle class="stick-base" cx="250" cy="142" r="27"/><circle class="stick-knob" data-stick="right" cx="250" cy="142" r="15"/>
      <g class="dpad"><path class="dpad-shape" d="M83 105 h15 v17 h17 v15 h-17 v17 h-15 v-17 h-17 v-15 h17z"/><circle data-dpad="12" cx="90.5" cy="112" r="6"/><circle data-dpad="13" cx="90.5" cy="152" r="6"/><circle data-dpad="14" cx="70" cy="129.5" r="6"/><circle data-dpad="15" cx="111" cy="129.5" r="6"/></g>
      <g class="face-controls">
        <circle class="face-button face-a" data-button="a" cx="347" cy="132" r="15"/><text x="347" y="136">A</text>
        <circle class="face-button launch-button face-b" data-button="b" cx="371" cy="105" r="15"/><text x="371" y="109">B</text>
        <circle class="face-button face-x" data-button="x" cx="323" cy="105" r="15"/><text x="323" y="109">X</text>
        <circle class="face-button face-y" data-button="y" cx="347" cy="79" r="15"/><text x="347" y="83">Y</text>
      </g>
      <text class="stick-label" x="154" y="174">MOVE</text><text class="stick-label" x="250" y="181">TURN</text>
      <text class="utility-label" x="186" y="108">VIEW</text><text class="utility-label" x="241" y="108">MENU</text>
    </svg>
    <p><span>ESQUERDO <b>DESLOCAR</b></span><span>DIREITO <b>GIRAR</b></span><span><kbd>B</kbd> LANÇAR</span><span>INTAKE AUTOMÁTICO</span></p>
  </article>`;

export function controlTestHtml(): string {
  return `<div class="control-test-grid">${padMarkup(1)}${padMarkup(2)}</div>`;
}

export function mountControlTest(root: HTMLElement): () => void {
  const cards = [1, 2].map((player) => root.querySelector<HTMLElement>(`.control-test-card[data-player="${player}"]`)!);
  const keys = new Set<string>();
  const down = (event: KeyboardEvent) => keys.add(event.code);
  const up = (event: KeyboardEvent) => keys.delete(event.code);
  const blur = () => keys.clear();
  window.addEventListener("keydown", down);
  window.addEventListener("keyup", up);
  window.addEventListener("blur", blur);

  const frame = () => {
    const pads = typeof navigator.getGamepads === "function" ? navigator.getGamepads() : [];
    cards.forEach((card, index) => {
      const player = (index + 1) as 1 | 2;
      const pad = pads[index]?.connected ? pads[index]! : null;
      const keyboard = player === 1
        ? { x: Number(keys.has("KeyD")) - Number(keys.has("KeyA")), y: Number(keys.has("KeyS")) - Number(keys.has("KeyW")), turn: Number(keys.has("KeyE")) - Number(keys.has("KeyQ")), launch: keys.has("KeyF"), vertical: keys.has("KeyW") || keys.has("KeyS"), horizontal: keys.has("KeyA") || keys.has("KeyD") }
        : { x: Number(keys.has("ArrowRight")) - Number(keys.has("ArrowLeft")), y: Number(keys.has("ArrowDown")) - Number(keys.has("ArrowUp")), turn: Number(keys.has("KeyL")) - Number(keys.has("KeyJ")), launch: keys.has("KeyY"), vertical: keys.has("ArrowUp") || keys.has("ArrowDown"), horizontal: keys.has("ArrowLeft") || keys.has("ArrowRight") };
      const rightAxes = pad ? rightStickAxes(pad) : { x: keyboard.turn, y: 0 };
      const axes = pad ? [pad.axes[0] ?? 0, pad.axes[1] ?? 0, rightAxes.x, rightAxes.y] : [keyboard.x, keyboard.y, rightAxes.x, rightAxes.y];
      const left = card.querySelector<SVGCircleElement>('[data-stick="left"]')!;
      const rightKnob = card.querySelector<SVGCircleElement>('[data-stick="right"]')!;
      left.setAttribute("transform", `translate(${axes[0] * 13} ${axes[1] * 13})`);
      rightKnob.setAttribute("transform", `translate(${axes[2] * 10} ${axes[3] * 10})`);
      card.querySelectorAll<SVGCircleElement>("[data-button]").forEach((button) => button.classList.toggle("active", pad ? faceButtonPressed(pad, button.dataset.button as FaceButton) : (button.dataset.button === "b" && keyboard.launch)));
      card.querySelectorAll<SVGCircleElement>("[data-dpad]").forEach((button) => button.classList.toggle("active", pad ? !!pad.buttons[Number(button.dataset.dpad)]?.pressed : keyboard.vertical || keyboard.horizontal));
      const status = card.querySelector<HTMLElement>("[data-status]")!;
      status.textContent = pad ? `Conectado · ${pad.id || `Controle ${player}`}` : (keyboard.vertical || keyboard.horizontal || keyboard.launch ? "Teclado detectado" : `Sem controle ${player} · pressione um botão para conectar`);
      card.classList.toggle("connected", !!pad || keyboard.vertical || keyboard.horizontal || keyboard.launch);
    });
    raf = requestAnimationFrame(frame);
  };
  let raf = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("keydown", down);
    window.removeEventListener("keyup", up);
    window.removeEventListener("blur", blur);
  };
}
