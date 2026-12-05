import { lerJSON } from "./armazenamento.js";

export const CHAVE_TEMA = "pixelpet:tema";

const TEMAS = ["claro", "escuro"];

// Ordem de decisão: tema salvo pela pessoa, depois o tema do sistema.
export function temaInicial() {
  const salvo = lerJSON(CHAVE_TEMA, null);
  if (TEMAS.includes(salvo)) return salvo;

  const escuroNoSistema = globalThis.matchMedia?.(
    "(prefers-color-scheme: dark)"
  )?.matches;

  return escuroNoSistema ? "escuro" : "claro";
}

export function alternarTema(tema) {
  return tema === "escuro" ? "claro" : "escuro";
}