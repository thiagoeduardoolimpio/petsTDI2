import { useCallback, useEffect, useState } from "react";

// Devolve a hora atual e uma função para atualizá-la. A hora se atualiza
// sozinha a cada minuto (e ao voltar para a aba), para os tempos de fome e
// refeição acompanharem o relógio.
export function useAgora(intervalo = 60000) {
  const [agora, setAgora] = useState(() => Date.now());
  const atualizar = useCallback(() => setAgora(Date.now()), []);

  useEffect(() => {
    const id = setInterval(atualizar, intervalo);
    document.addEventListener("visibilitychange", atualizar);

    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", atualizar);
    };
  }, [atualizar, intervalo]);

  return [agora, atualizar];
}
