import IconeCoracao from "./IconeCoracao.jsx";
import PetAvatar from "./PetAvatar.jsx";

function PetCard({ pet, onAdotar, onDetalhes, onFavoritar, onEditar, onRemover }) {
  const adotado = pet.status === "Adotado";
  const classeStatus = adotado ? "adotado" : "disponivel";

  return (
    <article className={`card ${classeStatus}`}>
      <span className={`selo ${classeStatus}`}>{pet.status}</span>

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

      <div className="card-imagem">
        <PetAvatar
          especie={pet.especie}
          visual={pet.visual}
          rotulo={`${pet.nome}, ${pet.especie}`}
          tamanho={112}
        />
      </div>

      <h3>{pet.nome}</h3>
      <p className="especie">{pet.especie}</p>
      <p className="detalhe">
        {pet.personalidade} · {pet.raridade}
      </p>
      <p className="detalhe">Energia: {pet.energia}</p>
      <meter
        className="energia"
        min="0"
        max="100"
        value={pet.energia}
        aria-label={`Energia de ${pet.nome}`}
      />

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
        <button
          type="button"
          className="botao pequeno"
          onClick={() => onEditar(pet)}
          aria-label={`Editar ${pet.nome}`}
        >
          Editar
        </button>
        <button
          type="button"
          className="botao pequeno perigo"
          onClick={() => onRemover(pet)}
          aria-label={`Remover ${pet.nome}`}
        >
          Remover
        </button>
      </div>
    </article>
  );
}

export default PetCard;