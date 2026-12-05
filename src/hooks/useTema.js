import { useEffect, useState } from "react";
import { CHAVE_TEMA, alternarTema, temaInicial } from "../utils/tema.js";
import { salvarJSON } from "../utils/armazenamento.js";

// Guarda o tema atual, aplica no <html data-tema="..."> e salva a escolha.
export function useTema() {
  const [tema, setTema] = useState(temaInicial);

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    salvarJSON(CHAVE_TEMA, tema);
  }, [tema]);

  return [tema, () => setTema(alternarTema)];
}