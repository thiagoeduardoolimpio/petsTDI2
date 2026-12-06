import { useState } from "react";
import { RARIDADES } from "../data/opcoes.js";
import { ESPECIES } from "../data/visual.js";
import { validarPet } from "../utils/validarPet.js";
import { corPadraoDaEspecie, normalizarVisual } from "../utils/visual.js";
import Atelie from "./Atelie.jsx";

function PetForm({ petEmEdicao, onSalvar, onCancelar }) {
  const [nome, setNome] = useState(petEmEdicao?.nome ?? "");
  const [especie, setEspecie] = useState(petEmEdicao?.especie ?? ESPECIES[0].id);
  const [energia, setEnergia] = useState(petEmEdicao?.energia ?? 50);
  const [personalidade, setPersonalidade] = useState(
    petEmEdicao?.personalidade ?? ""
  );
  const [raridade, setRaridade] = useState(petEmEdicao?.raridade ?? "Comum");
  const [status, setStatus] = useState(petEmEdicao?.status ?? "Disponível");
  // "visualInicial" fica guardado para o botão Restaurar do ateliê.
  const [visualInicial] = useState(() =>
    normalizarVisual(petEmEdicao?.visual, petEmEdicao?.especie ?? ESPECIES[0].id)
  );
  const [visual, setVisual] = useState(visualInicial);
  const [erro, setErro] = useState("");

  // Ao trocar de espécie, a cor acompanha a cor padrão da nova espécie,
  // mas só se a pessoa ainda não tiver escolhido outra cor.
  function trocarEspecie(novaEspecie) {
    if (visual.cor === corPadraoDaEspecie(especie)) {
      setVisual((atual) => ({ ...atual, cor: corPadraoDaEspecie(novaEspecie) }));
    }
    setEspecie(novaEspecie);
  }

  function enviarFormulario(event) {
    event.preventDefault();

    const dados = { nome, especie, personalidade, energia };
    const mensagemErro = validarPet(dados);

    if (mensagemErro) {
      setErro(mensagemErro);
      return;
    }

    setErro("");
    onSalvar({
      nome: nome.trim(),
      especie: especie.trim(),
      personalidade: personalidade.trim(),
      energia: Number(energia),
      raridade,
      status,
      visual,
    });
  }

  return (
    <form className="formulario" onSubmit={enviarFormulario}>
      <div className="campos">
        <label className="campo">
          Nome
          <input
            type="text"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            maxLength={60}
            required
          />
        </label>

        <label className="campo">
          Espécie
          <select
            value={especie}
            onChange={(event) => trocarEspecie(event.target.value)}
          >
            {ESPECIES.map((opcao) => (
              <option key={opcao.id} value={opcao.id}>
                {opcao.id}
              </option>
            ))}
          </select>
        </label>

        <label className="campo">
          Personalidade
          <input
            type="text"
            value={personalidade}
            onChange={(event) => setPersonalidade(event.target.value)}
            maxLength={60}
            required
          />
        </label>

        <label className="campo">
          Energia (0 a 100)
          <input
            type="number"
            min="0"
            max="100"
            step="1"
            value={energia}
            onChange={(event) => setEnergia(event.target.value)}
            required
          />
        </label>

        <label className="campo">
          Raridade
          <select
            value={raridade}
            onChange={(event) => setRaridade(event.target.value)}
          >
            {RARIDADES.map((opcao) => (
              <option key={opcao} value={opcao}>
                {opcao}
              </option>
            ))}
          </select>
        </label>

        <label className="campo">
          Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="Disponível">Disponível</option>
            <option value="Adotado">Adotado</option>
          </select>
        </label>
      </div>

      <Atelie
        especie={especie}
        visual={visual}
        inicial={visualInicial}
        aoMudar={setVisual}
      />

      {erro && <p className="aviso erro" role="alert">{erro}</p>}

      <div className="botoes-form">
        <button type="submit" className="botao">
          {petEmEdicao ? "Salvar alterações" : "Cadastrar"}
        </button>

        {petEmEdicao && (
          <button type="button" className="botao secundario" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default PetForm;