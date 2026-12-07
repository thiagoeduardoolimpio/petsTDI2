import { useEffect, useRef, useState } from "react";
import PetCard from "./components/PetCard.jsx";
import PetForm from "./components/PetForm.jsx";
import Abas from "./components/Abas.jsx";
import Confirmacao from "./components/Confirmacao.jsx";
import Dialogo from "./components/Dialogo.jsx";
import EditarAbrigo from "./components/EditarAbrigo.jsx";
import Filtros from "./components/Filtros.jsx";
import Painel from "./components/Painel.jsx";
import PetDetalhes from "./components/PetDetalhes.jsx";
import { useAgora } from "./hooks/useAgora.js";
import { useTema } from "./hooks/useTema.js";
import {
  carregarNomeAbrigo,
  salvarNomeAbrigo,
} from "./utils/abrigo.js";
import { adotarPet, contarAdotados } from "./utils/adocao.js";
import {
  FILTROS_VAZIOS,
  filtrarPets,
  opcoesDe,
  temFiltroAtivo,
} from "./utils/filtrarPets.js";
import { alternarFavorito, contarFavoritos } from "./utils/favoritos.js";
import { gerarId } from "./utils/id.js";
import { alimentarPet, estadoInicial } from "./utils/nivel.js";
import { carregarPets, salvarPets } from "./utils/persistencia.js";

function App() {
  const [pets, setPets] = useState(carregarPets);
  const [petEmEdicao, setPetEmEdicao] = useState(null);
  const [formAberto, setFormAberto] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [petParaRemover, setPetParaRemover] = useState(null);
  const [petParaAdotar, setPetParaAdotar] = useState(null);
  const [filtros, setFiltros] = useState(FILTROS_VAZIOS);
  const [idDetalhes, setIdDetalhes] = useState(null);
  const [aba, setAba] = useState("adocao");
  const [nomeAbrigo, setNomeAbrigo] = useState(carregarNomeAbrigo);
  const [editandoAbrigo, setEditandoAbrigo] = useState(false);
  const [tema, alternar] = useTema();
  const [agora, atualizarAgora] = useAgora();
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

  useEffect(() => {
    salvarNomeAbrigo(nomeAbrigo);
    document.title = nomeAbrigo;
  }, [nomeAbrigo]);

  function salvarNome(nome) {
    setNomeAbrigo(nome);
    setEditandoAbrigo(false);
    avisar("Nome do abrigo atualizado!");
  }

  useEffect(() => {
    salvarPets(pets);
    // a lista mudou (ex.: alguém comeu): atualiza a hora usada nos cálculos
    atualizarAgora();
  }, [pets, atualizarAgora]);

  function abrirCadastro() {
    setPetEmEdicao(null);
    setFormAberto(true);
  }

  function iniciarEdicao(pet) {
    setPetEmEdicao(pet);
    setFormAberto(true);
  }

  function fecharFormulario() {
    setFormAberto(false);
    setPetEmEdicao(null);
  }

  function salvarPet(dados) {
    if (petEmEdicao) {
      setPets((lista) =>
        lista.map((pet) =>
          pet.id === petEmEdicao.id ? { ...pet, ...dados } : pet
        )
      );
      avisar("Criatura atualizada com sucesso!");
    } else {
      setPets((lista) => [
        ...lista,
        { ...dados, id: gerarId(), ...estadoInicial() },
      ]);
      avisar("Criatura cadastrada com sucesso!");
    }

    fecharFormulario();
  }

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

  function alimentar(pet) {
    const resultado = alimentarPet(pets, pet.id);
    if (!resultado.alimentou) return;

    const alimentado = resultado.pets.find((item) => item.id === pet.id);
    setPets(resultado.pets);
    avisar(`${pet.nome} comeu e agora está no nível ${alimentado.nivel}!`);
  }

  function favoritar(pet) {
    setPets((lista) => alternarFavorito(lista, pet.id));
  }

  function pedirRemocao(pet) {
    setPetParaRemover(pet);
  }

  function confirmarRemocao() {
    const pet = petParaRemover;
    setPetParaRemover(null);

    setPets((lista) => lista.filter((item) => item.id !== pet.id));

    if (petEmEdicao?.id === pet.id) {
      fecharFormulario();
    }

    avisar(`${pet.nome} foi removido da lista.`);
  }

  const totalAdotados = contarAdotados(pets);
  // Na aba Favoritos, o mesmo filtro passa a mostrar só as favoritadas.
  const petsVisiveis = filtrarPets(pets, {
    ...filtros,
    somenteFavoritos: aba === "favoritos",
  });
  const abas = [
    { id: "adocao", rotulo: "Adoção", contagem: pets.length },
    { id: "favoritos", rotulo: "Favoritos", contagem: contarFavoritos(pets) },
    { id: "painel", rotulo: "Painel" },
  ];
  // Procura a criatura pelo id a cada renderização: se ela mudar, a janela atualiza.
  const petDetalhes = pets.find((pet) => pet.id === idDetalhes) ?? null;

  return (
    <>
      <header className="cabecalho">
        <div className="cabecalho-interno">
          <div className="marca">
            <h1>{nomeAbrigo}</h1>
            <p>Adotar · Cuidar · Explorar</p>
          </div>

          <div className="cabecalho-acoes">
            <p className="contador" aria-live="polite">
              Adoções <strong>{totalAdotados}</strong>
            </p>
            <button
              type="button"
              className="botao pequeno secundario"
              onClick={() => setEditandoAbrigo(true)}
            >
              Renomear
            </button>
            <button
              type="button"
              className="botao pequeno secundario"
              onClick={alternar}
            >
              {tema === "escuro" ? "Tema claro" : "Tema escuro"}
            </button>
          </div>
        </div>
      </header>

      <div className="app">
        <Abas abas={abas} atual={aba} aoMudar={setAba} />

        <main>
          {aba !== "painel" && (
            <>
              <h2>{aba === "favoritos" ? "Meus favoritos" : "Criaturas"}</h2>

              <Filtros
                filtros={filtros}
                personalidades={opcoesDe(pets, "personalidade")}
                aoMudar={setFiltros}
                aoLimpar={() => setFiltros(FILTROS_VAZIOS)}
              />

              {pets.length === 0 && <p>Nenhuma criatura cadastrada.</p>}
              {pets.length > 0 && petsVisiveis.length === 0 && (
                <p role="status">
                  {aba === "favoritos" && !temFiltroAtivo(filtros)
                    ? "Você ainda não favoritou nenhuma criatura."
                    : "Nenhuma criatura encontrada"}
                </p>
              )}

              <section className="lista" aria-label="Lista de criaturas">
                {petsVisiveis.map((pet) => (
                  <PetCard
                    key={pet.id}
                    pet={pet}
                    agora={agora}
                    onAdotar={pedirAdocao}
                    onAlimentar={alimentar}
                    onDetalhes={(item) => setIdDetalhes(item.id)}
                    onFavoritar={favoritar}
                  />
                ))}
              </section>
            </>
          )}

          {aba === "painel" && <Painel pets={pets} />}
        </main>

        <button type="button" className="botao flutuante" onClick={abrirCadastro}>
          <span className="fab-mais" aria-hidden="true">+</span> Nova
          <span className="fab-extra"> criatura</span>
        </button>

        <Dialogo
          aberto={formAberto}
          aoFechar={fecharFormulario}
          titulo={petEmEdicao ? `Editar ${petEmEdicao.nome}` : "Nova criatura"}
          largo
        >
          <PetForm
            key={petEmEdicao?.id ?? "novo"}
            petEmEdicao={petEmEdicao}
            onSalvar={salvarPet}
            onCancelar={fecharFormulario}
          />
        </Dialogo>

        {mensagem && (
          <p className="aviso sucesso toast" role="status" aria-live="polite">
            {mensagem}
          </p>
        )}

        <EditarAbrigo
          aberto={editandoAbrigo}
          nomeAtual={nomeAbrigo}
          aoSalvar={salvarNome}
          aoFechar={() => setEditandoAbrigo(false)}
        />

        <PetDetalhes
          pet={petDetalhes}
          agora={agora}
          aoEditar={(pet) => {
            setIdDetalhes(null);
            iniciarEdicao(pet);
          }}
          aoRemover={(pet) => {
            setIdDetalhes(null);
            pedirRemocao(pet);
          }}
          aoFechar={() => setIdDetalhes(null)}
        />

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
    </>
  );
}

export default App;