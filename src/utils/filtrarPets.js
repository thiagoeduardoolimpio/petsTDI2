// Deixa o texto em minúsculas e sem acentos, para "robo" achar "Robô".
export function normalizarTexto(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

// Estado inicial dos filtros: tudo vazio mostra todas as criaturas.
export const FILTROS_VAZIOS = {
  busca: "",
  especie: "",
  personalidade: "",
  raridade: "",
  somenteFavoritos: false,
};

// Devolve só as criaturas que combinam com TODOS os filtros escolhidos.
// A busca de texto olha o nome e a espécie.
export function filtrarPets(pets, filtros = FILTROS_VAZIOS) {
  const { busca, especie, personalidade, raridade, somenteFavoritos } = {
    ...FILTROS_VAZIOS,
    ...filtros,
  };
  const termo = normalizarTexto(busca);

  return pets.filter((pet) => {
    const combinaBusca =
      !termo ||
      normalizarTexto(pet.nome).includes(termo) ||
      normalizarTexto(pet.especie).includes(termo);

    return (
      combinaBusca &&
      (!especie || pet.especie === especie) &&
      (!personalidade || pet.personalidade === personalidade) &&
      (!raridade || pet.raridade === raridade) &&
      (!somenteFavoritos || pet.favorito === true)
    );
  });
}

// Valores diferentes de um campo, para montar as opções do filtro.
export function opcoesDe(pets, campo) {
  const valores = pets.map((pet) => pet[campo]).filter(Boolean);
  return [...new Set(valores)].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

export function temFiltroAtivo(filtros) {
  return Object.values({ ...FILTROS_VAZIOS, ...filtros }).some(
    (valor) => valor !== "" && valor !== false
  );
}