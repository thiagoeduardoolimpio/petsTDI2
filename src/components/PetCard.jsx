import PetAvatar from "./PetAvatar.jsx";

function PetCard({ pet, onEditar, onRemover }) {
  const classeStatus = pet.status === "Disponível" ? "disponivel" : "adotado";

  return (
    <article className={`card ${classeStatus}`}>
      <span className={`selo ${classeStatus}`}>{pet.status}</span>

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