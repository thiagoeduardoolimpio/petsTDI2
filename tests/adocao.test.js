import test from "node:test";
import assert from "node:assert/strict";
import { adotarPet, contarAdotados } from "../src/utils/adocao.js";

const lista = () => [
  { id: 1, nome: "Drako", status: "Disponível" },
  { id: 2, nome: "Luna", status: "Adotado" },
];

test("adotar uma criatura disponível muda o status e aumenta o contador", () => {
  const antes = lista();
  assert.equal(contarAdotados(antes), 1);

  const { pets, adotou } = adotarPet(antes, 1);

  assert.equal(adotou, true);
  assert.equal(pets[0].status, "Adotado");
  assert.equal(contarAdotados(pets), 2);
});

test("não é possível adotar a mesma criatura duas vezes", () => {
  const { pets, adotou } = adotarPet(lista(), 2);

  assert.equal(adotou, false);
  assert.equal(contarAdotados(pets), 1);
});

test("adotar duas vezes seguidas conta só uma adoção", () => {
  const primeira = adotarPet(lista(), 1);
  const segunda = adotarPet(primeira.pets, 1);

  assert.equal(segunda.adotou, false);
  assert.equal(contarAdotados(segunda.pets), 2);
});

test("id inexistente não altera nada", () => {
  const { pets, adotou } = adotarPet(lista(), 99);

  assert.equal(adotou, false);
  assert.deepEqual(pets, lista());
});

test("sem criaturas, o contador é zero", () => {
  assert.equal(contarAdotados([]), 0);
});