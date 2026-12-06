import { useEffect, useId, useRef } from "react";

// Janela sobre a tela, feita com o elemento nativo <dialog>.
// O navegador já cuida de: fechar com Esc, prender o foco dentro da janela
// e escurecer/desfocar o fundo (::backdrop, estilizado no CSS).
function Dialogo({ aberto, aoFechar, titulo, largo = false, children }) {
  const ref = useRef(null);
  const idTitulo = useId();

  // Abre ou fecha o <dialog> conforme a prop "aberto".
  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;

    if (aberto && !dialogo.open) dialogo.showModal();
    if (!aberto && dialogo.open) dialogo.close();
  }, [aberto]);

  // Clique no fundo escurecido: o alvo é o próprio <dialog>.
  function cliqueNoFundo(evento) {
    if (evento.target === evento.currentTarget) aoFechar();
  }

  return (
    <dialog
      ref={ref}
      className={`dialogo ${largo ? "largo" : ""}`}
      aria-labelledby={idTitulo}
      onClose={aoFechar}
      onClick={cliqueNoFundo}
    >
      <div className="dialogo-corpo">
        <header className="dialogo-topo">
          <h2 id={idTitulo}>{titulo}</h2>
          <button
            type="button"
            className="botao pequeno secundario"
            onClick={aoFechar}
            aria-label="Fechar janela"
          >
            Fechar
          </button>
        </header>

        {/* O conteúdo só existe enquanto a janela está aberta. */}
        {aberto && children}
      </div>
    </dialog>
  );
}

export default Dialogo;