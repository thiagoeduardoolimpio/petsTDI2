import { RARIDADES, STATUS } from "../data/opcoes.js";
import { petsIniciais } from "../data/pets.js";
import { lerJSON, salvarJSON } from "./armazenamento.js";
import { gerarId } from "./id.js";
import { INTERVALO_REFEICAO, NIVEL_MAXIMO } from "./nivel.js";
import { normalizarVisual } from "./visual.js";

export const CHAVE_PETS = "pebble:pets";

// Conserta ou descarta uma criatura vinda do localStorage.
// Devolve null se não houver como aproveitar (sem nome, por exemplo).
export function normalizarPet(bruto, agora = Date.now()) {
  if (!bruto || typeof bruto !== "object") return null;

  const nome = String(bruto.nome ?? "").trim();
  if (!nome) return null;

  const especie = String(bruto.especie ?? "").trim() || "Gato";
  const energia = Number(bruto.energia);

  return {
    id: bruto.id ?? gerarId(),
    nome,
    especie,
    personalidade: String(bruto.personalidade ?? "").trim() || "Tranquilo",
    energia: Number.isFinite(energia)
      ? Math.min(100, Math.max(0, Math.round(energia)))
      : 50,
    raridade: RARIDADES.includes(bruto.raridade) ? bruto.raridade : "Comum",
    status: STATUS.includes(bruto.status) ? bruto.status : "Disponível",
    favorito: bruto.favorito === true,
    nivel: Number.isFinite(bruto.nivel)
      ? Math.min(NIVEL_MAXIMO, Math.max(1, Math.round(bruto.nivel)))
      : 1,
    ultimaRefeicao: Number.isFinite(bruto.ultimaRefeicao)
      ? bruto.ultimaRefeicao
      : agora - INTERVALO_REFEICAO,
    visual: normalizarVisual(bruto.visual, especie),
  };
}

// Sem nada salvo (ou dado ilegível): começa com as criaturas de exemplo.
// Lista salva e vazia é respeitada: a pessoa pode ter removido todas.
export function carregarPets() {
  const salvo = lerJSON(CHAVE_PETS, null);
  if (!Array.isArray(salvo)) return petsIniciais.map((pet) => normalizarPet(pet));

  const pets = salvo.map((pet) => normalizarPet(pet)).filter(Boolean);
  if (salvo.length > 0 && pets.length === 0) {
    return petsIniciais.map((pet) => normalizarPet(pet));
  }

  return pets;
}

export function salvarPets(pets) {
  return salvarJSON(CHAVE_PETS, pets);
}