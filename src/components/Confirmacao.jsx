import Dialogo from "./Dialogo.jsx";

// Janela de "tem certeza?". Serve para remover, adotar...
function Confirmacao({
  aberto,
  titulo,
  texto,
  rotuloConfirmar,
  perigo = false,
  aoConfirmar,
  aoCancelar,
}) {
  return (
    <Dialogo aberto={aberto} aoFechar={aoCancelar} titulo={titulo}>
      <p className="dialogo-texto">{texto}</p>

      <div className="acoes dialogo-acoes">
        <button type="button" className="botao secundario" onClick={aoCancelar}>
          Cancelar
        </button>
        <button
          type="button"
          className={`botao ${perigo ? "perigo" : ""}`}
          onClick={aoConfirmar}
        >
          {rotuloConfirmar}
        </button>
      </div>
    </Dialogo>
  );
}

export default Confirmacao;