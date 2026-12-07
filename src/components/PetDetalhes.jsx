import "../styles/detalhes.css";
import Dialogo from "./Dialogo.jsx";
import PetAvatar from "./PetAvatar.jsx";
import { ACESSORIOS, CHAPEUS, CORES, ROUPAS } from "../data/visual.js";
import { nivelAtual } from "../utils/nivel.js";
import { normalizarVisual } from "../utils/visual.js";

const nomeDe = (lista, id) => lista.find((item) => item.id === id)?.nome ?? "";

function PetDetalhes({ pet, agora, aoEditar, aoRemover, aoFechar }) {
  const visual = normalizarVisual(pet?.visual, pet?.especie);

  return (
    <Dialogo aberto={pet !== null} aoFechar={aoFechar} titulo={pet?.nome ?? ""}>
      {pet && (
        <div className="detalhes">
          <div className="detalhes-palco">
            <PetAvatar
              especie={pet.especie}
              visual={pet.visual}
              rotulo={`${pet.nome}, ${pet.especie}`}
              tamanho={160}
            />
          </div>

          <dl className="detalhes-lista">
            <dt>Espécie</dt>
            <dd>{pet.especie}</dd>

            <dt>Personalidade</dt>
            <dd>{pet.personalidade}</dd>

            <dt>Raridade</dt>
            <dd>{pet.raridade}</dd>

            <dt>Energia</dt>
            <dd>
              {pet.energia} de 100
              <meter
                className="energia"
                min="0"
                max="100"
                value={pet.energia}
                aria-label={`Energia de ${pet.nome}`}
              />
            </dd>

            <dt>Nível</dt>
            <dd>{nivelAtual(pet, agora)}</dd>

            <dt>Última refeição</dt>
            <dd>
              {new Date(pet.ultimaRefeicao).toLocaleString("pt-BR", {
                dateStyle: "short",
                timeStyle: "short",
              })}
            </dd>

            <dt>Status</dt>
            <dd>{pet.status}</dd>

            <dt>Favorito</dt>
            <dd>{pet.favorito ? "Sim" : "Não"}</dd>

            <dt>Visual</dt>
            <dd>
              {nomeDe(CORES, visual.cor)}, {nomeDe(CHAPEUS, visual.chapeu).toLowerCase()},{" "}
              {nomeDe(ROUPAS, visual.roupa).toLowerCase()},{" "}
              {nomeDe(ACESSORIOS, visual.acessorio).toLowerCase()}
            </dd>
          </dl>

          <div className="acoes dialogo-acoes">
            <button type="button" className="botao secundario" onClick={() => aoEditar(pet)}>
              Editar
            </button>
            <button type="button" className="botao perigo" onClick={() => aoRemover(pet)}>
              Remover
            </button>
          </div>
        </div>
      )}
    </Dialogo>
  );
}

export default PetDetalhes;