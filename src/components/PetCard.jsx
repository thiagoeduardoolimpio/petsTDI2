import IconeCoracao from "./IconeCoracao.jsx";
import PetAvatar from "./PetAvatar.jsx";
import {
  estaFaminto,
  formatarTempo,
  nivelAtual,
  podeAlimentar,
  tempoAteFome,
  tempoAteRefeicao,
} from "../utils/nivel.js";

function PetCard({ pet, agora, onAdotar, onAlimentar, onDetalhes, onFavoritar }) {
  const adotado = pet.status === "Adotado";
  const classeStatus = adotado ? "adotado" : "disponivel";

  const podeComer = podeAlimentar(pet, agora);
  const faminto = estaFaminto(pet, agora);
  const ateFome = tempoAteFome(pet, agora);
  const urgente = faminto || ateFome <= 4 * 60 * 60 * 1000;

  return (
    <article className={`card ${classeStatus}`}>
      <div className="card-palco">
        <PetAvatar
          especie={pet.especie}
          visual={pet.visual}
          rotulo={`${pet.nome}, ${pet.especie}`}
          tamanho={120}
        />
      </div>

      <button
        type="button"
        className={`favorito ${pet.favorito ? "ativo" : ""}`}
        onClick={() => onFavoritar(pet)}
        aria-pressed={pet.favorito === true}
        aria-label={
          pet.favorito
            ? `Remover ${pet.nome} dos favoritos`
            : `Favoritar ${pet.nome}`
        }
      >
        <IconeCoracao cheio={pet.favorito === true} />
      </button>

      <h3>{pet.nome}</h3>
      <p className="especie">
        {pet.especie} · {pet.raridade}
      </p>
      <p className="detalhe">{pet.personalidade}</p>

      <div className="selos">
        <span className={`selo ${classeStatus}`}>{pet.status}</span>
        <span className="selo nivel">Nível {nivelAtual(pet, agora)}</span>
      </div>

      <div className="energia-linha">
        <span>Energia</span>
        <meter
          className="energia"
          min="0"
          max="100"
          value={pet.energia}
          aria-label={`Energia de ${pet.nome}`}
        />
        <span>{pet.energia}</span>
      </div>

      <p className={`fome ${urgente ? "alerta" : ""}`}>
        {faminto
          ? `Com fome! Perde outro nível em ${formatarTempo(ateFome)}`
          : `Precisa comer em ${formatarTempo(ateFome)}`}
      </p>

      <div className="acoes">
        <button
          type="button"
          className="botao pequeno"
          onClick={() => onAlimentar(pet)}
          disabled={!podeComer}
          aria-label={
            podeComer
              ? `Alimentar ${pet.nome}`
              : `${pet.nome} está satisfeito, pode comer de novo em ${formatarTempo(tempoAteRefeicao(pet, agora))}`
          }
        >
          {podeComer ? "Alimentar" : "Satisfeito"}
        </button>
        <button
          type="button"
          className="botao pequeno"
          onClick={() => onAdotar(pet)}
          disabled={adotado}
          aria-label={adotado ? `${pet.nome} já foi adotado` : `Adotar ${pet.nome}`}
        >
          {adotado ? "Adotado" : "Adotar"}
        </button>
        <button
          type="button"
          className="botao pequeno secundario"
          onClick={() => onDetalhes(pet)}
          aria-label={`Ver detalhes de ${pet.nome}`}
        >
          Detalhes
        </button>
      </div>
    </article>
  );
}

export default PetCard;
