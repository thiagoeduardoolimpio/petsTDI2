// Navegação entre as seções do app.
// "abas" é uma lista de { id, rotulo, contagem }.
function Abas({ abas, atual, aoMudar }) {
  return (
    <nav className="abas" aria-label="Seções do abrigo">
      {abas.map((aba) => (
        <button
          key={aba.id}
          type="button"
          className={`aba ${aba.id === atual ? "ativa" : ""}`}
          aria-current={aba.id === atual ? "page" : undefined}
          onClick={() => aoMudar(aba.id)}
        >
          {aba.rotulo}
          {aba.contagem !== undefined && (
            <span className="aba-contagem">{aba.contagem}</span>
          )}
        </button>
      ))}
    </nav>
  );
}

export default Abas;