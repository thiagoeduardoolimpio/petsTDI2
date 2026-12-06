import test from "node:test";
import assert from "node:assert/strict";
import { adotarPet } from "../src/utils/adocao.js";
import { resumirAbrigo } from "../src/utils/painel.js";

const lista = () => [
  { id: 1, especie: "Gato", status: "Disponível", favorito: true },
  { id: 2, especie: "Gato", status: "Adotado", favorito: false },
  { id: 3, especie: "Robô", status: "Disponível", favorito: false },
];

test("conta total, disponíveis, adotados e favoritos", () => {
  const resumo = resumirAbrigo(lista());

  assert.equal(resumo.total, 3);
  assert.equal(resumo.disponiveis, 2);
  assert.equal(resumo.adotados, 1);
  assert.equal(resumo.favoritos, 1);
});

test("agrupa por espécie, da mais comum para a menos comum", () => {
  assert.deepEqual(resumirAbrigo(lista()).porEspecie, [
    { especie: "Gato", quantidade: 2 },
    { especie: "Robô", quantidade: 1 },
  ]);
});

test("ao adotar, disponíveis cai em 1 e adotados sobe em 1", () => {
  const antes = resumirAbrigo(lista());
  const { pets } = adotarPet(lista(), 1);
  const depois = resumirAbrigo(pets);

  assert.equal(depois.disponiveis, antes.disponiveis - 1);
  assert.equal(depois.adotados, antes.adotados + 1);
});

test("sem criaturas, tudo fica zerado e sem erro", () => {
  assert.deepEqual(resumirAbrigo([]), {
    total: 0,
    disponiveis: 0,
    adotados: 0,
    favoritos: 0,
    porEspecie: [],
  });
});