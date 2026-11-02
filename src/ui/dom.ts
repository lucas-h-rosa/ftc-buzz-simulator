// Buzz Simulator — Criado por Lucas Hochmann Rosa (https://github.com/lucas-h-rosa), em parceria com WestSharksFTC #24823.

/** Escapa texto digitado pelo usuário antes de colocar em HTML. */
export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
