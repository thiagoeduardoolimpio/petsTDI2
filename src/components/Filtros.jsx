import { RARIDADES } from "../data/opcoes.js";
import { ESPECIES } from "../data/visual.js";
import { temFiltroAtivo } from "../utils/filtrarPets.js";

// Barra de pesquisa e filtros ("Encontre seu companheiro").
// "filtros" é um objeto: { busca, especie, personalidade, raridade }.
function Filtros({ filtros, personalidades, aoMudar, aoLimpar }) {
  function mudar(campo, valor) {
    aoMudar({ ...filtros, [campo]: valor });
  }

  return (
    <div className="filtros" role="search">
      <label className="campo campo-busca">
        Pesquisar
        <input
          type="search"
          value={filtros.busca}
          onChange={(evento) => mudar("busca", evento.target.value)}
          placeholder="Nome ou espécie"
          maxLength={60}
        />
      </label>

      <label className="campo">
        Espécie
        <select
          value={filtros.especie}
          onChange={(evento) => mudar("especie", evento.target.value)}
        >
          <option value="">Todas</option>
          {ESPECIES.map((especie) => (
            <option key={especie.id} value={especie.id}>
              {especie.id}
            </option>
          ))}
        </select>
      </label>

      <label className="campo">
        Personalidade
        <select
          value={filtros.personalidade}
          onChange={(evento) => mudar("personalidade", evento.target.value)}
        >
          <option value="">Todas</option>
          {personalidades.map((personalidade) => (
            <option key={personalidade} value={personalidade}>
              {personalidade}
            </option>
          ))}
        </select>
      </label>

      <label className="campo">
        Raridade
        <select
          value={filtros.raridade}
          onChange={(evento) => mudar("raridade", evento.target.value)}
        >
          <option value="">Todas</option>
          {RARIDADES.map((raridade) => (
            <option key={raridade} value={raridade}>
              {raridade}
            </option>
          ))}
        </select>
      </label>

      <label className="campo campo-check">
        <input
          type="checkbox"
          checked={filtros.somenteFavoritos}
          onChange={(evento) => mudar("somenteFavoritos", evento.target.checked)}
        />
        Só favoritos
      </label>

      {temFiltroAtivo(filtros) && (
        <button type="button" className="botao pequeno secundario" onClick={aoLimpar}>
          Limpar filtros
        </button>
      )}
    </div>
  );
}

export default Filtros;