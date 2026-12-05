import test from "node:test";
import assert from "node:assert/strict";
import { CORES, LOOKS } from "../src/data/visual.js";
import {
  aplicarLook,
  lookAtivo,
  normalizarVisual,
  visualAleatorio,
} from "../src/utils/visual.js";

test("normalizarVisual completa um visual ausente com os padrões da espécie", () => {
  assert.deepEqual(normalizarVisual(undefined, "Dragão"), {
    cor: "menta",
    chapeu: "nenhum",
    roupa: "nenhuma",
    acessorio: "nenhum",
  });
});

test("normalizarVisual troca valores desconhecidos pelo padrão", () => {
  const visual = normalizarVisual(
    { cor: "xyz", chapeu: "mago", roupa: "inexistente", acessorio: 42 },
    "Gato"
  );

  assert.equal(visual.cor, "lilas");
  assert.equal(visual.chapeu, "mago");
  assert.equal(visual.roupa, "nenhuma");
  assert.equal(visual.acessorio, "nenhum");
});

test("espécie desconhecida usa a cor padrão geral", () => {
  assert.equal(normalizarVisual({}, "Cachorro").cor, "lilas");
});

test("aplicarLook troca o conjunto e mantém a cor", () => {
  const look = LOOKS.find((item) => item.id === "pirata");
  const visual = aplicarLook({ cor: "azul", chapeu: "nenhum", roupa: "nenhuma", acessorio: "nenhum" }, look);

  assert.equal(visual.cor, "azul");
  assert.equal(visual.chapeu, "pirata");
  assert.equal(visual.acessorio, "tapa");
  assert.ok(lookAtivo(visual, look));
});

test("visualAleatorio sempre devolve ids válidos, inclusive nos extremos", () => {
  for (const sorteio of [0, 0.5, 0.999999, 1]) {
    const visual = visualAleatorio(() => sorteio);
    assert.deepEqual(normalizarVisual(visual, "Gato"), visual);
  }

  assert.equal(visualAleatorio(() => 0).cor, CORES[0].id);
});