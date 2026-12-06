import { useState } from "react";
import {
  ACESSORIOS,
  CHAPEUS,
  CORES,
  LOOKS,
  ROUPAS,
} from "../data/visual.js";
import {
  aplicarLook,
  lookAtivo,
  visualAleatorio,
} from "../utils/visual.js";
import PetAvatar from "./PetAvatar.jsx";

// Cada aba do ateliê edita um campo do "visual" (menos "looks", que troca três).
const CATEGORIAS = [
  { id: "chapeu", rotulo: "Chapéus", itens: CHAPEUS },
  { id: "roupa", rotulo: "Roupas", itens: ROUPAS },
  { id: "acessorio", rotulo: "Acessórios", itens: ACESSORIOS },
  { id: "cor", rotulo: "Cores", itens: CORES },
  { id: "looks", rotulo: "Looks", itens: LOOKS },
];

// Ateliê: palco com o personagem grande e miniaturas para vestir.
// É um componente "controlado": quem usa guarda o visual e recebe as mudanças.
function Atelie({ especie, visual, inicial, aoMudar }) {
  const [categoriaId, setCategoriaId] = useState("chapeu");
  const categoria = CATEGORIAS.find((item) => item.id === categoriaId);

  // Mostra como o personagem ficaria com a opção da miniatura.
  function visualCom(item) {
    return categoriaId === "looks"
      ? aplicarLook(visual, item)
      : { ...visual, [categoriaId]: item.id };
  }

  const estaEscolhida = (item) =>
    categoriaId === "looks"
      ? lookAtivo(visual, item)
      : visual[categoriaId] === item.id;

  return (
    <section className="atelie" aria-label="Ateliê do personagem">
      <div className="atelie-palco">
        <PetAvatar
          especie={especie}
          visual={visual}
          rotulo="Prévia da criatura"
          tamanho={170}
        />

        <div className="atelie-acoes">
          <button
            type="button"
            className="botao pequeno secundario"
            onClick={() => aoMudar(visualAleatorio())}
          >
            Surpresa
          </button>
          <button
            type="button"
            className="botao pequeno secundario"
            onClick={() => aoMudar(inicial)}
          >
            Restaurar
          </button>
        </div>
      </div>

      <div className="atelie-painel">
        <div className="atelie-categorias" role="group" aria-label="O que vestir">
          {CATEGORIAS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`categoria ${item.id === categoriaId ? "ativa" : ""}`}
              aria-pressed={item.id === categoriaId}
              onClick={() => setCategoriaId(item.id)}
            >
              {item.rotulo}
            </button>
          ))}
        </div>

        {/* Cada miniatura é um botão de rádio: o teclado (setas) funciona de graça. */}
        <fieldset className="atelie-opcoes">
          <legend className="so-leitor">{categoria.rotulo}</legend>

          {categoria.itens.map((item) => (
            <label key={item.id} className="opcao">
              <input
                type="radio"
                name={`atelie-${categoriaId}`}
                checked={estaEscolhida(item)}
                onChange={() =>
                  aoMudar(visualCom(item))
                }
              />
              {categoriaId === "cor" ? (
                <span
                  className="amostra"
                  style={{ background: item.base, borderColor: item.escuro }}
                />
              ) : (
                <PetAvatar
                  especie={especie}
                  visual={visualCom(item)}
                  rotulo=""
                  tamanho={64}
                />
              )}
              <span>{item.nome}</span>
            </label>
          ))}
        </fieldset>
      </div>
    </section>
  );
}

export default Atelie;