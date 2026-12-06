import "../../styles/painel.css";
import { resumirAbrigo } from "../utils/painel.js";

// Painel do abrigo: números resumidos e criaturas por espécie.
function Painel({ pets }) {
  const resumo = resumirAbrigo(pets);
  const maior = Math.max(1, ...resumo.porEspecie.map((item) => item.quantidade));

  const numeros = [
    { rotulo: "Disponíveis", valor: resumo.disponiveis },
    { rotulo: "Adotadas", valor: resumo.adotados },
    { rotulo: "Favoritas", valor: resumo.favoritos },
    { rotulo: "No abrigo", valor: resumo.total },
  ];

  return (
    <section className="painel" aria-label="Painel do abrigo">
      <h2>Painel do abrigo</h2>

      <ul className="painel-numeros">
        {numeros.map((item) => (
          <li key={item.rotulo}>
            <strong>{item.valor}</strong>
            <span>{item.rotulo}</span>
          </li>
        ))}
      </ul>

      <h3>Por espécie</h3>

      {resumo.porEspecie.length === 0 ? (
        <p className="detalhe">Nenhuma criatura cadastrada.</p>
      ) : (
        <ul className="painel-especies">
          {resumo.porEspecie.map((item) => (
            <li key={item.especie}>
              <span>{item.especie}</span>
              <span className="barra" aria-hidden="true">
                <span style={{ width: `${(item.quantidade / maior) * 100}%` }} />
              </span>
              <strong>{item.quantidade}</strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Painel;