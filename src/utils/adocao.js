// Regras da central de adoção (funções puras, fáceis de testar).

// Só uma criatura disponível pode ser adotada. Se já estiver adotada
// (ou não existir), a lista volta igual e "adotou" é false.
export function adotarPet(pets, id) {
  const pet = pets.find((item) => item.id === id);

  if (!pet || pet.status === "Adotado") {
    return { pets, adotou: false };
  }

  return {
    pets: pets.map((item) =>
      item.id === id ? { ...item, status: "Adotado" } : item
    ),
    adotou: true,
  };
}

// O contador é calculado a partir da lista, então nunca fica fora de sincronia.
export function contarAdotados(pets) {
  return pets.filter((pet) => pet.status === "Adotado").length;
}