import {
  ACESSORIOS,
  CHAPEUS,
  CORES,
  ESPECIES,
  ROUPAS,
} from "../data/visual.js";

const temId = (lista, id) => lista.some((item) => item.id === id);

export function corPadraoDaEspecie(especie) {
  return ESPECIES.find((item) => item.id === especie)?.corPadrao ?? "lilas";
}

export function normalizarVisual(visual, especie) {
  const v = visual ?? {};

  return {
    cor: temId(CORES, v.cor) ? v.cor : corPadraoDaEspecie(especie),
    chapeu: temId(CHAPEUS, v.chapeu) ? v.chapeu : "nenhum",
    roupa: temId(ROUPAS, v.roupa) ? v.roupa : "nenhuma",
    acessorio: temId(ACESSORIOS, v.acessorio) ? v.acessorio : "nenhum",
  };
}

// Aplica um preset mantendo a cor escolhida.
export function aplicarLook(visual, look) {
  return {
    ...visual,
    chapeu: look.chapeu,
    roupa: look.roupa,
    acessorio: look.acessorio,
  };
}

export function lookAtivo(visual, look) {
  return (
    visual.chapeu === look.chapeu &&
    visual.roupa === look.roupa &&
    visual.acessorio === look.acessorio
  );
}

// "sortear" é injetável para facilitar o teste.
export function visualAleatorio(sortear = Math.random) {
  const escolher = (lista) =>
    lista[Math.min(lista.length - 1, Math.floor(sortear() * lista.length))].id;

  return {
    cor: escolher(CORES),
    chapeu: escolher(CHAPEUS),
    roupa: escolher(ROUPAS),
    acessorio: escolher(ACESSORIOS),
  };
}