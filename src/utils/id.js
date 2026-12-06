// Identificador único de cada criatura (nunca repete, então nunca confunde duas).
export function gerarId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}