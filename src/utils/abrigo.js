import { lerJSON, salvarJSON } from "./armazenamento.js";

export const CHAVE_ABRIGO = "pebble:abrigo";
export const NOME_PADRAO = "Pebble";
export const LIMITE_NOME = 40;

export function validarNomeAbrigo(nome) {
  const limpo = String(nome ?? "").trim();

  if (!limpo) return "Digite um nome para o abrigo.";
  if (limpo.length > LIMITE_NOME) {
    return `O nome pode ter no máximo ${LIMITE_NOME} caracteres.`;
  }

  return "";
}

export function carregarNomeAbrigo() {
  const salvo = lerJSON(CHAVE_ABRIGO, null);
  return typeof salvo === "string" && validarNomeAbrigo(salvo) === ""
    ? salvo.trim()
    : NOME_PADRAO;
}

export function salvarNomeAbrigo(nome) {
  return salvarJSON(CHAVE_ABRIGO, nome);
}