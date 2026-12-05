import { useState } from "react";
import { RARIDADES } from "../data/opcoes.js";
import {
  ACESSORIOS,
  CHAPEUS,
  CORES,
  ESPECIES,
  LOOKS,
  ROUPAS,
} from "../data/visual.js";
import { validarPet } from "../utils/validarPet.js";
import {
  aplicarLook,
  corPadraoDaEspecie,
  lookAtivo,
  normalizarVisual,
  visualAleatorio,
} from "../utils/visual.js";
import PetAvatar from "./PetAvatar.jsx";

function PetForm({ petEmEdicao, onSalvar, onCancelar }) {
  const [nome, setNome] = useState(petEmEdicao?.nome ?? "");
  const [especie, setEspecie] = useState(petEmEdicao?.especie ?? ESPECIES[0].id);
  const [energia, setEnergia] = useState(petEmEdicao?.energia ?? 50);
  const [personalidade, setPersonalidade] = useState(
    petEmEdicao?.personalidade ?? ""
  );
  const [raridade, setRaridade] = useState(petEmEdicao?.raridade ?? "Comum");
  const [status, setStatus] = useState(petEmEdicao?.status ?? "Disponível");
  const [visual, setVisual] = useState(() =>
    normalizarVisual(petEmEdicao?.visual, petEmEdicao?.especie ?? ESPECIES[0].id)
  );
  const [erro, setErro] = useState("");

  // Ao trocar de espécie, a cor acompanha a cor padrão da nova espécie,
  // mas só se a pessoa ainda não tiver escolhido outra cor.
  function trocarEspecie(novaEspecie) {
    if (visual.cor === corPadraoDaEspecie(especie)) {
      setVisual((atual) => ({ ...atual, cor: corPadraoDaEspecie(novaEspecie) }));
    }
    setEspecie(novaEspecie);
  }

  function mudarVisual(campo, valor) {
    setVisual((atual) => ({ ...atual, [campo]: valor }));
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
    <form
      className={`formulario ${petEmEdicao ? "editando" : ""}`}
      onSubmit={enviarFormulario}
    >
      <h2>{petEmEdicao ? "Editar criatura" : "Nova criatura"}</h2>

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

      <fieldset className="visual">
        <legend>Visual da criatura</legend>

        <div className="visual-layout">
          <div className="visual-previa">
            <PetAvatar
              especie={especie}
              visual={visual}
              rotulo="Prévia da criatura"
              tamanho={140}
            />
            <button
              type="button"
              className="botao pequeno secundario"
              onClick={() => setVisual(visualAleatorio())}
            >
              Surpresa
            </button>
          </div>

          <div className="visual-controles">
            <div className="campo">
              Cor
              <div className="cores">
                {CORES.map((cor) => (
                  <button
                    key={cor.id}
                    type="button"
                    className={`cor ${visual.cor === cor.id ? "ativa" : ""}`}
                    style={{ background: cor.base, borderColor: cor.escuro }}
                    onClick={() => mudarVisual("cor", cor.id)}
                    aria-label={cor.nome}
                    aria-pressed={visual.cor === cor.id}
                  />
                ))}
              </div>
            </div>

            <div className="campos">
              <label className="campo">
                Chapéu
                <select
                  value={visual.chapeu}
                  onChange={(event) => mudarVisual("chapeu", event.target.value)}
                >
                  {CHAPEUS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.nome}
                    </option>
                  ))}
                </select>
              </label>

              <label className="campo">
                Roupa
                <select
                  value={visual.roupa}
                  onChange={(event) => mudarVisual("roupa", event.target.value)}
                >
                  {ROUPAS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.nome}
                    </option>
                  ))}
                </select>
              </label>

              <label className="campo">
                Acessório
                <select
                  value={visual.acessorio}
                  onChange={(event) => mudarVisual("acessorio", event.target.value)}
                >
                  {ACESSORIOS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.nome}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>

        <div className="campo">
          Looks prontos
          <div className="looks">
            {LOOKS.map((look) => (
              <button
                key={look.id}
                type="button"
                className={`look ${lookAtivo(visual, look) ? "ativo" : ""}`}
                onClick={() => setVisual((atual) => aplicarLook(atual, look))}
                aria-pressed={lookAtivo(visual, look)}
              >
                <PetAvatar
                  especie={especie}
                  visual={aplicarLook(visual, look)}
                  rotulo=""
                  tamanho={56}
                />
                <span>{look.nome}</span>
              </button>
            ))}
          </div>
        </div>
      </fieldset>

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