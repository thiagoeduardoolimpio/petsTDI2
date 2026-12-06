import IconeCoracao from "./IconeCoracao.jsx";
import PetAvatar from "./PetAvatar.jsx";

// Cartão da lista: mostra só o resumo. O restante fica na janela de detalhes.
function PetCard({ pet, onAdotar, onDetalhes, onFavoritar }) {
  const adotado = pet.status === "Adotado";
  const classeStatus = adotado ? "adotado" : "disponivel";

  return (
    <article className={`card ${classeStatus}`}>
      {/* O personagem fica "saindo" pela borda de cima do cartão. */}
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
      <span className={`selo ${classeStatus}`}>{pet.status}</span>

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

      <div className="acoes">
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