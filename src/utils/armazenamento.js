// Leitura e gravação no localStorage sem nunca deixar o app quebrar.
// O localStorage pode lançar erro (modo privado, espaço cheio, dado
// corrompido), por isso tudo passa por try/catch.

export function lerJSON(chave, padrao) {
  try {
    const texto = localStorage.getItem(chave);
    return texto === null ? padrao : JSON.parse(texto);
  } catch {
    return padrao;
  }
}

export function salvarJSON(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch {
    return false;
  }
}