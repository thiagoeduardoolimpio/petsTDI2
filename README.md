<div align="center">

<img src="public/favicon.svg" alt="Pebble" width="84" />

# Pebble

**Abrigo virtual de criaturas para adotar, alimentar e vestir.**

[Acessar o site](https://pebblepets.vercel.app) · [Como rodar](#como-rodar) · [Regras do jogo](#regras-de-alimentação)

![React](https://img.shields.io/badge/React-19-20232a?style=flat&logo=react&logoColor=61dafb)
![Vite](https://img.shields.io/badge/Vite-8-20232a?style=flat&logo=vite&logoColor=ffd62e)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-20232a?style=flat&logo=javascript&logoColor=f7df1e)
![CSS](https://img.shields.io/badge/CSS-puro-20232a?style=flat&logo=css3&logoColor=1572b6)
![Testes](https://img.shields.io/badge/testes-node%3Atest-20232a?style=flat)

<br />

<img src="galeria/01-adocao.png" alt="Tela de adoção do Pebble" width="880" />

</div>

<br />

## Sobre

O Pebble é um abrigo de criaturas feito em React. Cada pebble tem espécie, personalidade, raridade, energia e um visual próprio, desenhado em SVG e editável. Dá para cadastrar, adotar, favoritar e cuidar: se um pebble fica 24 horas sem comer, ele perde um nível.

Todos os dados ficam salvos no navegador, então não há servidor nem cadastro.

## Telas

<table>
  <tr>
    <td width="50%" valign="top"><img src="galeria/01-adocao.png" alt="Tela de adoção" /><br /><b>Adoção</b><br /><sub>Lista de criaturas com busca e filtros por espécie, personalidade e raridade.</sub></td>
    <td width="50%" valign="top"><img src="galeria/02-favoritos.png" alt="Aba de favoritos" /><br /><b>Favoritos</b><br /><sub>Só as criaturas marcadas com o coração, com os mesmos filtros.</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="galeria/03-painel.png" alt="Painel do abrigo" /><br /><b>Painel</b><br /><sub>Números do abrigo: disponíveis, adotados, favoritos e criaturas por espécie.</sub></td>
    <td width="50%" valign="top"><img src="galeria/04-detalhes.png" alt="Detalhes da criatura" /><br /><b>Detalhes</b><br /><sub>Dados completos, nível, última refeição e as opções de editar ou remover.</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="galeria/05-atelie.png" alt="Ateliê de personagens" /><br /><b>Ateliê</b><br /><sub>Edição do visual: chapéus, roupas, acessórios, cores e looks prontos.</sub></td>
    <td width="50%" valign="top"><img src="galeria/06-nome-do-abrigo.png" alt="Janela para renomear o abrigo" /><br /><b>Nome do abrigo</b><br /><sub>O nome do abrigo é escolhido pelo usuário e fica salvo no navegador.</sub></td>
  </tr>
</table>

O app tem tema claro e escuro, trocados pelo botão no topo.

## Como usar

| Quero... | Faça isto |
| --- | --- |
| Adotar | Clique em **Adotar** no cartão e confirme. O contador no topo sobe. |
| Alimentar | Clique em **Alimentar**. O pebble sobe 1 nível. |
| Favoritar | Clique no coração do cartão. Os favoritos ficam na aba **Favoritos**. |
| Procurar | Use a busca (nome ou espécie, sem diferenciar acentos) e os filtros de espécie, personalidade e raridade. |
| Ver detalhes | Clique em **Detalhes**. Daí dá para **editar** ou **remover**. |
| Criar | Clique em **Nova criatura**, preencha os dados e vista o personagem no ateliê. |
| Ver números | Abra a aba **Painel**. |
| Mudar o nome do abrigo | Clique em **Renomear** no topo. |
| Mudar o tema | Clique em **Tema escuro** ou **Tema claro**. A escolha fica salva. |

## Regras de alimentação

- Alimentar sobe 1 nível, até o nível 10.
- Depois de comer, o pebble só come de novo após 8 horas.
- A cada 24 horas sem comer, ele perde 1 nível, sem passar do nível 1.
- A queda também vale com o app fechado: o nível é calculado a partir da hora da última refeição.

Os valores ficam em `src/utils/nivel.js` (`PRAZO_FOME`, `INTERVALO_REFEICAO` e `NIVEL_MAXIMO`).

## Como rodar

### Pelo navegador

Sem instalar nada: **[pebblepets.vercel.app](https://pebblepets.vercel.app)**

### Na sua máquina

Precisa do [Node.js](https://nodejs.org) 20.19 ou mais novo.

```bash
git clone https://github.com/thiagoeduardoolimpio/pebblePets.git
cd pets
npm install
npm run dev
```

O app abre em `http://localhost:5173`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Abre a versão de produção localmente |
| `npm test` | Roda os testes das regras |
| `npm run lint` | Analisa o código com o oxlint |

## Tecnologias

| | |
| --- | --- |
| Interface | React 19 |
| Build | Vite 8 |
| Linguagem | JavaScript (ES Modules) |
| Estilo | CSS puro com variáveis para os temas, `<dialog>` nativo e `backdrop-filter` |
| Personagens | SVG desenhado em componentes React, sem imagens externas |
| Dados | `localStorage`, com proteção contra dado corrompido |
| Testes | `node:test` |
| Qualidade | oxlint |
| Fonte | Nunito (`@fontsource-variable/nunito`) |
| Hospedagem | Vercel |

## Estrutura

```text
src/
├── components/   cartões, filtros, janelas, ateliê, painel
├── data/         criaturas de exemplo, opções e catálogo do visual
├── hooks/        useTema, useAgora
├── styles/       tema, botões, layout, cartões, janelas e ateliê
├── utils/        regras de negócio (funções puras)
├── App.jsx
├── index.css
└── main.jsx

tests/            testes automatizados das regras
galeria/          imagens deste README
```

As regras ficam separadas da interface, em `src/utils/`, como funções puras. Por isso cada uma tem teste: adoção, favoritos, filtros, painel, nível e fome, persistência e tema.

## Sobre o projeto

Feito por [Thiago](https://github.com/thiagoeduardoolimpio), estudante de Sistemas de Informação no IFSuldeminas, para a matéria de Tecnologia em Desenvolvimento de Internet II.

Gostou? Deixa uma estrela no repositório.