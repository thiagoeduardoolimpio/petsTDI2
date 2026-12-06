import test from "node:test";
import assert from "node:assert/strict";
import {
  filtrarPets,
  normalizarTexto,
  opcoesDe,
  temFiltroAtivo,
} from "../src/utils/filtrarPets.js";

const pets = [
  { id: 1, nome: "Drako", especie: "Dragão", personalidade: "Valente", raridade: "Raro", favorito: true },
  { id: 2, nome: "Byte", especie: "Robô", personalidade: "Curioso", raridade: "Lendário" },
  { id: 3, nome: "Luna", especie: "Gato", personalidade: "Curioso", raridade: "Raro" },
];

test("normalizarTexto tira acentos, maiúsculas e espaços", () => {
  assert.equal(normalizarTexto("  Dragão "), "dragao");
  assert.equal(normalizarTexto(undefined), "");
});

test("sem busca, devolve todas as criaturas", () => {
  assert.equal(filtrarPets(pets, { busca: "" }).length, 3);
  assert.equal(filtrarPets(pets).length, 3);
});

test("busca pelo nome, ignorando maiúsculas", () => {
  assert.deepEqual(
    filtrarPets(pets, { busca: "LUN" }).map((pet) => pet.id),
    [3]
  );
});

test("busca pela espécie, ignorando acentos", () => {
  assert.deepEqual(
    filtrarPets(pets, { busca: "robo" }).map((pet) => pet.id),
    [2]
  );
  assert.deepEqual(
    filtrarPets(pets, { busca: "dragao" }).map((pet) => pet.id),
    [1]
  );
});

test("busca sem resultado devolve lista vazia", () => {
  assert.deepEqual(filtrarPets(pets, { busca: "zzz" }), []);
});

test("filtra por espécie", () => {
  assert.deepEqual(
    filtrarPets(pets, { especie: "Gato" }).map((pet) => pet.id),
    [3]
  );
});

test("filtra por personalidade e por raridade", () => {
  assert.deepEqual(
    filtrarPets(pets, { personalidade: "Curioso" }).map((pet) => pet.id),
    [2, 3]
  );
  assert.deepEqual(
    filtrarPets(pets, { raridade: "Raro" }).map((pet) => pet.id),
    [1, 3]
  );
});

test("vários filtros juntos exigem que todos combinem", () => {
  assert.deepEqual(
    filtrarPets(pets, { personalidade: "Curioso", raridade: "Raro" }).map(
      (pet) => pet.id
    ),
    [3]
  );
  assert.deepEqual(filtrarPets(pets, { especie: "Gato", raridade: "Lendário" }), []);
});

test("opcoesDe lista valores sem repetir, em ordem alfabética", () => {
  assert.deepEqual(opcoesDe(pets, "personalidade"), ["Curioso", "Valente"]);
  assert.deepEqual(opcoesDe([], "especie"), []);
});

test("temFiltroAtivo indica se algum filtro foi preenchido", () => {
  assert.equal(temFiltroAtivo({}), false);
  assert.equal(temFiltroAtivo({ raridade: "Raro" }), true);
});

test("somenteFavoritos mostra apenas as favoritadas", () => {
  assert.deepEqual(
    filtrarPets(pets, { somenteFavoritos: true }).map((pet) => pet.id),
    [1]
  );
  assert.equal(filtrarPets(pets, { somenteFavoritos: false }).length, 3);
  assert.equal(temFiltroAtivo({ somenteFavoritos: true }), true);
});