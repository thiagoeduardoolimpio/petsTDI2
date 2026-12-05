// Catálogo do visual das criaturas.
// components/PetAvatar.jsx, e o id daqui é a chave que liga os dois.

// O id da espécie é o próprio nome, o mesmo texto que aparece no cartão.
export const ESPECIES = [
  { id: "Gato", corPadrao: "lilas" },
  { id: "Dragão", corPadrao: "menta" },
  { id: "Polvo", corPadrao: "rosa" },
  { id: "Robô", corPadrao: "nevoa" },
  { id: "Fantasma", corPadrao: "noite" },
];

// base = cor principal, escuro = contorno e sombras.
export const CORES = [
  { id: "rosa", nome: "Rosa", base: "#f9a8c9", escuro: "#d9709a" },
  { id: "lilas", nome: "Lilás", base: "#c4a7f5", escuro: "#9170d6" },
  { id: "azul", nome: "Azul", base: "#8ecbf5", escuro: "#4f9bd6" },
  { id: "menta", nome: "Menta", base: "#8fe3c0", escuro: "#4fb88c" },
  { id: "sol", nome: "Sol", base: "#fde68a", escuro: "#e0b93c" },
  { id: "pessego", nome: "Pêssego", base: "#ffc09f", escuro: "#e8895c" },
  { id: "nevoa", nome: "Névoa", base: "#e3e8f5", escuro: "#9aa6c4" },
  { id: "noite", nome: "Noite", base: "#6b6488", escuro: "#403a5c" },
];

export const CHAPEUS = [
  { id: "nenhum", nome: "Sem chapéu" },
  { id: "mago", nome: "Chapéu de mago" },
  { id: "pirata", nome: "Chapéu de pirata" },
  { id: "chef", nome: "Chapéu de chef" },
  { id: "coroa", nome: "Coroa" },
  { id: "festa", nome: "Chapéu de festa" },
  { id: "gorro", nome: "Gorro de inverno" },
  { id: "bone", nome: "Boné" },
  { id: "laco", nome: "Laço" },
];

export const ROUPAS = [
  { id: "nenhuma", nome: "Sem roupa" },
  { id: "cachecol", nome: "Cachecol" },
  { id: "borboleta", nome: "Gravata borboleta" },
  { id: "camiseta", nome: "Camiseta listrada" },
  { id: "macacao", nome: "Macacão" },
  { id: "moletom", nome: "Moletom" },
  { id: "avental", nome: "Avental" },
  { id: "capa", nome: "Capa" },
];

export const ACESSORIOS = [
  { id: "nenhum", nome: "Sem acessório" },
  { id: "oculos", nome: "Óculos redondo" },
  { id: "sol", nome: "Óculos de sol" },
  { id: "tapa", nome: "Tapa-olho" },
  { id: "fone", nome: "Fone de ouvido" },
];

// Presets: combinações prontas de chapéu + roupa + acessório.
export const LOOKS = [
  { id: "mago", nome: "Mago", chapeu: "mago", roupa: "capa", acessorio: "nenhum" },
  { id: "pirata", nome: "Pirata", chapeu: "pirata", roupa: "camiseta", acessorio: "tapa" },
  { id: "chef", nome: "Chef", chapeu: "chef", roupa: "avental", acessorio: "nenhum" },
  { id: "realeza", nome: "Realeza", chapeu: "coroa", roupa: "capa", acessorio: "nenhum" },
  { id: "festa", nome: "Festa", chapeu: "festa", roupa: "borboleta", acessorio: "sol" },
  { id: "inverno", nome: "Inverno", chapeu: "gorro", roupa: "cachecol", acessorio: "nenhum" },
  { id: "dev", nome: "Dev", chapeu: "nenhum", roupa: "moletom", acessorio: "fone" },
  { id: "skatista", nome: "Skatista", chapeu: "bone", roupa: "macacao", acessorio: "sol" },
];