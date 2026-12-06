// Resumo para o painel do abrigo. É calculado a partir da lista a cada
// renderização, então atualiza sozinho ao cadastrar, adotar, editar ou remover.
export function resumirAbrigo(pets) {
  const porEspecie = new Map();

  for (const pet of pets) {
    porEspecie.set(pet.especie, (porEspecie.get(pet.especie) ?? 0) + 1);
  }

  return {
    total: pets.length,
    disponiveis: pets.filter((pet) => pet.status === "Disponível").length,
    adotados: pets.filter((pet) => pet.status === "Adotado").length,
    favoritos: pets.filter((pet) => pet.favorito).length,
    porEspecie: [...porEspecie.entries()]
      .map(([especie, quantidade]) => ({ especie, quantidade }))
      .sort((a, b) => b.quantidade - a.quantidade || a.especie.localeCompare(b.especie, "pt-BR")),
  };
}