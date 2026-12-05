import test from "node:test";
import assert from "node:assert/strict";
import { lerJSON, salvarJSON } from "../src/utils/armazenamento.js";

// localStorage falso, só para o teste.
function criarArmazenamentoFalso(inicial = {}) {
  const dados = { ...inicial };
  return {
    getItem: (chave) => (chave in dados ? dados[chave] : null),
    setItem: (chave, valor) => {
      dados[chave] = String(valor);
    },
  };
}

test("lê um valor salvo e devolve o padrão quando não há nada", () => {
  globalThis.localStorage = criarArmazenamentoFalso({ a: '{"x":1}' });

  assert.deepEqual(lerJSON("a", null), { x: 1 });
  assert.equal(lerJSON("inexistente", "padrao"), "padrao");
});

test("JSON corrompido não quebra: devolve o padrão", () => {
  globalThis.localStorage = criarArmazenamentoFalso({ a: "{quebrado" });

  assert.equal(lerJSON("a", "padrao"), "padrao");
});

test("salva e lê de volta", () => {
  globalThis.localStorage = criarArmazenamentoFalso();

  assert.equal(salvarJSON("b", [1, 2]), true);
  assert.deepEqual(lerJSON("b", null), [1, 2]);
});

test("sem localStorage disponível, leitura e gravação não lançam erro", () => {
  delete globalThis.localStorage;

  assert.equal(lerJSON("a", "padrao"), "padrao");
  assert.equal(salvarJSON("a", 1), false);
});