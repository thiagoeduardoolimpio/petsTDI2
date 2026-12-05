import test from "node:test";
import assert from "node:assert/strict";
import { alternarTema, temaInicial } from "../src/utils/tema.js";

function simular({ salvo, sistemaEscuro }) {
  globalThis.localStorage = {
    getItem: () => (salvo === undefined ? null : JSON.stringify(salvo)),
  };
  globalThis.matchMedia = () => ({ matches: sistemaEscuro });
}

test("usa o tema salvo, mesmo que o sistema prefira outro", () => {
  simular({ salvo: "claro", sistemaEscuro: true });
  assert.equal(temaInicial(), "claro");
});

test("sem tema salvo, segue o sistema", () => {
  simular({ sistemaEscuro: true });
  assert.equal(temaInicial(), "escuro");

  simular({ sistemaEscuro: false });
  assert.equal(temaInicial(), "claro");
});

test("tema salvo inválido é ignorado", () => {
  simular({ salvo: "roxo", sistemaEscuro: false });
  assert.equal(temaInicial(), "claro");
});

test("alternarTema troca entre claro e escuro", () => {
  assert.equal(alternarTema("claro"), "escuro");
  assert.equal(alternarTema("escuro"), "claro");
});