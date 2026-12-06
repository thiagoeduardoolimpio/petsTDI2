import { useEffect, useRef, useState } from "react";
import PetCard from "./components/PetCard.jsx";
import PetForm from "./components/PetForm.jsx";
import Confirmacao from "./components/Confirmacao.jsx";
import Filtros from "./components/Filtros.jsx";
import { useTema } from "./hooks/useTema.js";
import { adotarPet, contarAdotados } from "./utils/adocao.js";
import {
  FILTROS_VAZIOS,
  filtrarPets,
  opcoesDe,
} from "./utils/filtrarPets.js";
import { alternarFavorito } from "./utils/favoritos.js";
import { gerarId } from "./utils/id.js";
import { carregarPets, salvarPets } from "./utils/persistencia.js";

function App() {
  // carregarPets lê o localStorage só na primeira renderização.
  const [pets, setPets] = useState(carregarPets);
  const [petEmEdicao, setPetEmEdicao] = useState(null);
  const [mensagem, setMensagem] = useState("");
  const [petParaRemover, setPetParaRemover] = useState(null);
  const [petParaAdotar, setPetParaAdotar] = useState(null);
  const [filtros, setFiltros] = useState(FILTROS_VAZIOS);
  const [tema, alternar] = useTema();
  const timerMensagem = useRef(null);

  // Cancela o aviso anterior para não apagar uma mensagem mais recente.
  function avisar(texto) {
    setMensagem(texto);
    clearTimeout(timerMensagem.current);
    timerMensagem.current = setTimeout(() => setMensagem(""), 3000);
  }

  useEffect(() => {
    return () => clearTimeout(timerMensagem.current);
  }, []);

  // Toda vez que a lista muda (cadastro, edição, remoção...), salva de novo.
  useEffect(() => {
    salvarPets(pets);
  }, [pets]);

  function salvarPet(dados) {
    if (petEmEdicao) {
      setPets((lista) =>
        lista.map((pet) =>
          pet.id === petEmEdicao.id ? { ...pet, ...dados } : pet
        )
      );
      setPetEmEdicao(null);
      avisar("Criatura atualizada com sucesso!");
      return;
    }

    setPets((lista) => [...lista, { ...dados, id: gerarId() }]);
    avisar("Criatura cadastrada com sucesso!");
  }

  function iniciarEdicao(pet) {
    setPetEmEdicao(pet);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Adoção: o botão abre a confirmação; adotar de verdade só depois do "sim".
  function pedirAdocao(pet) {
    setPetParaAdotar(pet);
  }

  function confirmarAdocao() {
    const pet = petParaAdotar;
    setPetParaAdotar(null);

    const resultado = adotarPet(pets, pet.id);
    if (!resultado.adotou) return;

    setPets(resultado.pets);
    avisar(`${pet.nome} foi adotado com sucesso!`);
  }

  function favoritar(pet) {
    setPets((lista) => alternarFavorito(lista, pet.id));
  }

  // O botão "Remover" do cartão só abre a confirmação...
  function pedirRemocao(pet) {
    setPetParaRemover(pet);
  }

  // ...e a remoção de verdade acontece quando a pessoa confirma.
  function confirmarRemocao() {
    const pet = petParaRemover;
    setPetParaRemover(null);

    setPets((lista) => lista.filter((item) => item.id !== pet.id));

    if (petEmEdicao?.id === pet.id) {
      setPetEmEdicao(null);
    }

    avisar(`${pet.nome} foi removido da lista.`);
  }

  const totalAdotados = contarAdotados(pets);
  const petsVisiveis = filtrarPets(pets, filtros);

  return (
    <div className="app">
      <header className="topo">
        <h1>PixelPet Rescue</h1>
        <p>Adotar · Cuidar · Explorar</p>
        <p className="contador" aria-live="polite">
          Adoções: <strong>{totalAdotados}</strong>
        </p>
        <button
          type="button"
          className="botao pequeno secundario botao-tema"
          onClick={alternar}
        >
          {tema === "escuro" ? "Tema claro" : "Tema escuro"}
        </button>
      </header>

      <main>
        <PetForm
          key={petEmEdicao?.id ?? "novo"}
          petEmEdicao={petEmEdicao}
          onSalvar={salvarPet}
          onCancelar={() => setPetEmEdicao(null)}
        />

        {mensagem && (
          <p className="aviso sucesso" role="status" aria-live="polite">
            {mensagem}
          </p>
        )}

        <h2>Minhas Criaturas</h2>

        <Filtros
          filtros={filtros}
          personalidades={opcoesDe(pets, "personalidade")}
          aoMudar={setFiltros}
          aoLimpar={() => setFiltros(FILTROS_VAZIOS)}
        />

        {pets.length === 0 && <p>Nenhuma criatura cadastrada.</p>}
        {pets.length > 0 && petsVisiveis.length === 0 && (
          <p role="status">Nenhuma criatura encontrada</p>
        )}

        <section className="lista" aria-label="Lista de criaturas">
          {petsVisiveis.map((pet) => (
            <PetCard
              key={pet.id}
              pet={pet}
              onAdotar={pedirAdocao}
              onFavoritar={favoritar}
              onEditar={iniciarEdicao}
              onRemover={pedirRemocao}
            />
          ))}
        </section>
      </main>

      <Confirmacao
        aberto={petParaAdotar !== null}
        titulo="Adotar criatura"
        texto={`Confirma a adoção de ${petParaAdotar?.nome}?`}
        rotuloConfirmar="Adotar"
        aoConfirmar={confirmarAdocao}
        aoCancelar={() => setPetParaAdotar(null)}
      />

      <Confirmacao
        aberto={petParaRemover !== null}
        titulo="Remover criatura"
        texto={`Remover ${petParaRemover?.nome}? Esta ação não pode ser desfeita.`}
        rotuloConfirmar="Remover"
        perigo
        aoConfirmar={confirmarRemocao}
        aoCancelar={() => setPetParaRemover(null)}
      />
    </div>
  );
}

export default App;