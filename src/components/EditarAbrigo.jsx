import { useState } from "react";
import Dialogo from "./Dialogo.jsx";
import { LIMITE_NOME, validarNomeAbrigo } from "../utils/abrigo.js";

// Janela para trocar o nome do abrigo. Não deixa salvar com o campo vazio.
function EditarAbrigo({ aberto, nomeAtual, aoSalvar, aoFechar }) {
  return (
    <Dialogo aberto={aberto} aoFechar={aoFechar} titulo="Nome do abrigo">
      {/* O conteúdo só existe com a janela aberta, então o campo começa sempre com o nome atual. */}
      <FormAbrigo nomeAtual={nomeAtual} aoSalvar={aoSalvar} aoFechar={aoFechar} />
    </Dialogo>
  );
}

function FormAbrigo({ nomeAtual, aoSalvar, aoFechar }) {
  const [nome, setNome] = useState(nomeAtual);
  const [erro, setErro] = useState("");

  function enviar(evento) {
    evento.preventDefault();

    const mensagemErro = validarNomeAbrigo(nome);
    if (mensagemErro) {
      setErro(mensagemErro);
      return;
    }

    aoSalvar(nome.trim());
  }

  return (
    <form onSubmit={enviar}>
      <label className="campo">
        Como seu abrigo vai se chamar?
        <input
          type="text"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          maxLength={LIMITE_NOME + 10}
          autoFocus
        />
      </label>

      {erro && (
        <p className="aviso erro" role="alert">
          {erro}
        </p>
      )}

      <div className="acoes dialogo-acoes">
        <button type="button" className="botao secundario" onClick={aoFechar}>
          Cancelar
        </button>
        <button type="submit" className="botao">
          Salvar nome
        </button>
      </div>
    </form>
  );
}

export default EditarAbrigo;