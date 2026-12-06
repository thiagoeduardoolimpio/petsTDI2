import test from "node:test";
import assert from "node:assert/strict";
import { petsIniciais } from "../src/data/pets.js";
import {
  CHAVE_PETS,
  carregarPets,
  normalizarPet,
  salvarPets,
} from "../src/utils/persistencia.js";

function armazenamentoCom(dados) {
  const guardado = { ...dados };
  globalThis.localStorage = {
    getItem: (chave) => (chave in guardado ? guardado[chave] : null),
    setItem: (chave, valor) => {
      guardado[chave] = String(valor);
    },
  };
}

test("sem dados salvos, começa com as criaturas padrão", () => {
  armazenamentoCom({});
  assert.deepEqual(carregarPets(), petsIniciais);
});

test("dado corrompido não gera erro e volta ao padrão", () => {
  armazenamentoCom({ [CHAVE_PETS]: "{quebrado" });
  assert.deepEqual(carregarPets(), petsIniciais);

  armazenamentoCom({ [CHAVE_PETS]: '{"nao":"e lista"}' });
  assert.deepEqual(carregarPets(), petsIniciais);
});

test("salvar e carregar mantém os dados", () => {
  armazenamentoCom({});
  const pets = [{ ...petsIniciais[0], favorito: true, status: "Adotado" }];

  salvarPets(pets);
  const carregados = carregarPets();

  assert.equal(carregados.length, 1);
  assert.equal(carregados[0].favorito, true);
  assert.equal(carregados[0].status, "Adotado");
});

test("lista salva vazia é respeitada", () => {
  armazenamentoCom({ [CHAVE_PETS]: "[]" });
  assert.deepEqual(carregarPets(), []);
});

test("itens sem nome são descartados e campos inválidos são consertados", () => {
  armazenamentoCom({
    [CHAVE_PETS]: JSON.stringify([
      { id: 1, nome: "   " },
      { id: 2, nome: "Nina", energia: 500, raridade: "Mítico", status: "?" },
    ]),
  });

  const [pet, ...resto] = carregarPets();

  assert.equal(resto.length, 0);
  assert.equal(pet.nome, "Nina");
  assert.equal(pet.energia, 100);
  assert.equal(pet.raridade, "Comum");
  assert.equal(pet.status, "Disponível");
  assert.equal(pet.favorito, false);
  assert.equal(pet.visual.chapeu, "nenhum");
});

test("se nenhum item for aproveitável, volta ao padrão", () => {
  armazenamentoCom({ [CHAVE_PETS]: JSON.stringify([null, 3, { nome: "" }]) });
  assert.deepEqual(carregarPets(), petsIniciais);
});

test("normalizarPet rejeita o que não é objeto", () => {
  assert.equal(normalizarPet(null), null);
  assert.equal(normalizarPet("texto"), null);
});