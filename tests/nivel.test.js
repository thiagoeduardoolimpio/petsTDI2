import test from "node:test";
import assert from "node:assert/strict";
import {
  INTERVALO_REFEICAO,
  NIVEL_MAXIMO,
  PRAZO_FOME,
  alimentarPet,
  estaFaminto,
  estadoInicial,
  formatarTempo,
  nivelAtual,
  podeAlimentar,
  tempoAteFome,
  tempoAteRefeicao,
} from "../src/utils/nivel.js";

const HORA = 60 * 60 * 1000;
const AGORA = 1_700_000_000_000;

const pebble = (extra = {}) => ({
  id: 1,
  nome: "Luna",
  nivel: 3,
  ultimaRefeicao: AGORA,
  ...extra,
});

test("alimentar sobe 1 nível e registra a refeição", () => {
  const antes = pebble({ ultimaRefeicao: AGORA - INTERVALO_REFEICAO });
  const { pets, alimentou } = alimentarPet([antes], 1, AGORA);

  assert.equal(alimentou, true);
  assert.equal(pets[0].nivel, 4);
  assert.equal(pets[0].ultimaRefeicao, AGORA);
});

test("recém alimentado não pode comer de novo até o intervalo passar", () => {
  const lista = [pebble()];
  const resultado = alimentarPet(lista, 1, AGORA + HORA);

  assert.equal(resultado.alimentou, false);
  assert.equal(resultado.pets, lista);
  assert.equal(podeAlimentar(lista[0], AGORA + INTERVALO_REFEICAO), true);
});

test("pebble inexistente não é alimentado", () => {
  const lista = [pebble()];
  assert.equal(alimentarPet(lista, 99, AGORA + 10 * HORA).alimentou, false);
});

test("o nível não passa do máximo", () => {
  const cheio = pebble({ nivel: NIVEL_MAXIMO, ultimaRefeicao: AGORA - 9 * HORA });
  const { pets } = alimentarPet([cheio], 1, AGORA);

  assert.equal(pets[0].nivel, NIVEL_MAXIMO);
});

test("sem comer por 24h, perde 1 nível", () => {
  assert.equal(nivelAtual(pebble(), AGORA + PRAZO_FOME - 1), 3);
  assert.equal(nivelAtual(pebble(), AGORA + PRAZO_FOME), 2);
});

test("a cada 24h perde mais 1 nível, mas nunca fica abaixo de 1", () => {
  assert.equal(nivelAtual(pebble(), AGORA + 2 * PRAZO_FOME + HORA), 1);
  assert.equal(nivelAtual(pebble(), AGORA + 10 * PRAZO_FOME), 1);
});

test("alimentar depois de perder nível sobe a partir do nível atual", () => {
  const quando = AGORA + PRAZO_FOME + HORA;
  const { pets } = alimentarPet([pebble()], 1, quando);

  assert.equal(pets[0].nivel, 3);
});

test("estaFaminto e tempoAteFome acompanham o relógio da fome", () => {
  assert.equal(estaFaminto(pebble(), AGORA + 23 * HORA), false);
  assert.equal(estaFaminto(pebble(), AGORA + 25 * HORA), true);
  assert.equal(tempoAteFome(pebble(), AGORA + 20 * HORA), 4 * HORA);
  assert.equal(tempoAteFome(pebble(), AGORA + 25 * HORA), 23 * HORA);
});

test("tempoAteRefeicao zera quando já pode comer", () => {
  assert.equal(tempoAteRefeicao(pebble(), AGORA + 2 * HORA), 6 * HORA);
  assert.equal(tempoAteRefeicao(pebble(), AGORA + 9 * HORA), 0);
});

test("relógio do aparelho atrasado não gera nível negativo", () => {
  assert.equal(nivelAtual(pebble(), AGORA - 5 * HORA), 3);
});

test("pebble novo começa no nível 1 e já pode comer", () => {
  const novo = estadoInicial(AGORA);

  assert.equal(novo.nivel, 1);
  assert.equal(podeAlimentar(novo, AGORA), true);
});

test("formatarTempo mostra horas e minutos", () => {
  assert.equal(formatarTempo(0), "agora");
  assert.equal(formatarTempo(45 * 60000), "45 min");
  assert.equal(formatarTempo(5 * HORA), "5h");
  assert.equal(formatarTempo(5 * HORA + 20 * 60000), "5h 20min");
});
