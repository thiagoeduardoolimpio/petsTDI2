import { useEffect, useState } from "react";
import { CHAVE_TEMA, alternarTema, temaInicial } from "../utils/tema.js";
import { salvarJSON } from "../utils/armazenamento.js";

export function useTema() {
  const [tema, setTema] = useState(temaInicial);

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    salvarJSON(CHAVE_TEMA, tema);
  }, [tema]);

  return [tema, () => setTema(alternarTema)];
}