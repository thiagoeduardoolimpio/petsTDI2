const HORA = 60 * 60 * 1000;

// Regras de alimentação. Para mudar o jogo, basta mexer nestes três valores.
export const PRAZO_FOME = 24 * HORA;
export const INTERVALO_REFEICAO = 8 * HORA;
export const NIVEL_MAXIMO = 10;

// Todo pebble guarda "nivel" (o nível na última refeição) e "ultimaRefeicao".
// Um pebble novo começa no nível 1 e já pode comer, por isso a última
// refeição é marcada um intervalo atrás.
export function estadoInicial(agora = Date.now()) {
  return { nivel: 1, ultimaRefeicao: agora - INTERVALO_REFEICAO };
}

// A cada 24h sem comer, o pebble perde 1 nível (nunca abaixo do 1).
// O nível atual é calculado na hora, sem precisar de timer nem de salvar a queda.
export function nivelAtual(pet, agora = Date.now()) {
  const quedas = Math.floor(Math.max(0, agora - pet.ultimaRefeicao) / PRAZO_FOME);
  return Math.max(1, pet.nivel - quedas);
}

// Depois de comer, só pode comer de novo após o intervalo de refeição.
export function podeAlimentar(pet, agora = Date.now()) {
  return agora - pet.ultimaRefeicao >= INTERVALO_REFEICAO;
}

// Alimentar sobe 1 nível a partir do nível atual (até o máximo) e zera o relógio da fome.
export function alimentarPet(pets, id, agora = Date.now()) {
  const pet = pets.find((item) => item.id === id);

  if (!pet || !podeAlimentar(pet, agora)) {
    return { pets, alimentou: false };
  }

  const nivel = Math.min(NIVEL_MAXIMO, nivelAtual(pet, agora) + 1);

  return {
    pets: pets.map((item) =>
      item.id === id ? { ...item, nivel, ultimaRefeicao: agora } : item
    ),
    alimentou: true,
  };
}

// Já passou de 24h sem comer: o pebble está perdendo níveis.
export function estaFaminto(pet, agora = Date.now()) {
  return agora - pet.ultimaRefeicao >= PRAZO_FOME;
}

// Tempo até a próxima queda de nível, em milissegundos.
export function tempoAteFome(pet, agora = Date.now()) {
  const passado = Math.max(0, agora - pet.ultimaRefeicao);
  return PRAZO_FOME - (passado % PRAZO_FOME);
}

// Tempo até poder comer de novo (0 quando já pode).
export function tempoAteRefeicao(pet, agora = Date.now()) {
  return Math.max(0, pet.ultimaRefeicao + INTERVALO_REFEICAO - agora);
}

// Exemplos: 3h 20min, 45min, agora.
export function formatarTempo(ms) {
  const minutos = Math.ceil(ms / 60000);

  if (minutos <= 0) return "agora";

  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;

  if (horas === 0) return `${resto} min`;
  if (resto === 0) return `${horas}h`;
  return `${horas}h ${resto}min`;
}
