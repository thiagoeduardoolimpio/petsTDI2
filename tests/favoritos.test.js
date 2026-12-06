import test from "node:test";
import assert from "node:assert/strict";
import { alternarFavorito, contarFavoritos } from "../src/utils/favoritos.js";

const lista = () => [
  { id: 1, nome: "Drako", favorito: false },
  { id: 2, nome: "Luna", favorito: true },
];

test("favoritar marca só a criatura escolhida", () => {
  const pets = alternarFavorito(lista(), 1);

  assert.equal(pets[0].favorito, true);
  assert.equal(pets[1].favorito, true);
  assert.equal(contarFavoritos(pets), 2);
});

test("desfavoritar tira da lista de favoritos sem remover a criatura", () => {
  const pets = alternarFavorito(lista(), 2);

  assert.equal(pets.length, 2);
  assert.equal(pets[1].favorito, false);
  assert.equal(contarFavoritos(pets), 0);
});

test("clicar duas vezes volta ao estado original", () => {
  const pets = alternarFavorito(alternarFavorito(lista(), 1), 1);
  assert.deepEqual(pets, lista());
});

test("id inexistente não altera nada", () => {
  assert.deepEqual(alternarFavorito(lista(), 99), lista());
});