// Favoritar e desfavoritar (funções puras).
// A criatura guarda o campo "favorito" (true/false). Como a lista inteira é
// salva no localStorage, os favoritos também sobrevivem ao recarregar a página.

// Troca o favorito de UMA criatura. Desfavoritar não remove a criatura da lista.
export function alternarFavorito(pets, id) {
  return pets.map((pet) =>
    pet.id === id ? { ...pet, favorito: !pet.favorito } : pet
  );
}

export function contarFavoritos(pets) {
  return pets.filter((pet) => pet.favorito).length;
}