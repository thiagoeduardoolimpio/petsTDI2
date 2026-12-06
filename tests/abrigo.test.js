import test from "node:test";
import assert from "node:assert/strict";
import {
  CHAVE_ABRIGO,
  LIMITE_NOME,
  NOME_PADRAO,
  carregarNomeAbrigo,
  validarNomeAbrigo,
} from "../src/utils/abrigo.js";

function armazenamentoCom(dados) {
  globalThis.localStorage = {
    getItem: (chave) => (chave in dados ? dados[chave] : null),
  };
}

test("aceita um nome normal", () => {
  assert.equal(validarNomeAbrigo("Casa dos Gatinhos"), "");
});

test("rejeita nome vazio ou só com espaços", () => {
  assert.match(validarNomeAbrigo(""), /Digite/);
  assert.match(validarNomeAbrigo("    "), /Digite/);
  assert.match(validarNomeAbrigo(undefined), /Digite/);
});

test("rejeita nome acima do limite e aceita exatamente o limite", () => {
  assert.match(validarNomeAbrigo("a".repeat(LIMITE_NOME + 1)), /máximo/);
  assert.equal(validarNomeAbrigo("a".repeat(LIMITE_NOME)), "");
});

test("carrega o nome salvo ou usa o padrão", () => {
  armazenamentoCom({ [CHAVE_ABRIGO]: '"Casa dos Gatinhos"' });
  assert.equal(carregarNomeAbrigo(), "Casa dos Gatinhos");

  armazenamentoCom({});
  assert.equal(carregarNomeAbrigo(), NOME_PADRAO);

  armazenamentoCom({ [CHAVE_ABRIGO]: '""' });
  assert.equal(carregarNomeAbrigo(), NOME_PADRAO);

  armazenamentoCom({ [CHAVE_ABRIGO]: "123" });
  assert.equal(carregarNomeAbrigo(), NOME_PADRAO);
});