import { useId } from "react";
import { CORES } from "../data/visual.js";
import { normalizarVisual } from "../utils/visual.js";

// Os personagens são desenhados em SVG, num quadro de 120 x 120.
// Camadas, de trás para frente:
//   capa -> partes de trás (orelhas, cauda...) -> corpo -> detalhes ->
//   rosto -> roupa -> fone -> acessório do rosto -> chapéu
//
// Cada espécie informa onde ficam o topo da cabeça (topo), os olhos (rosto) e
// o pescoço (pescoco). Chapéu, roupa e acessórios são desenhados uma vez só
// e deslocados com esses valores, então servem para qualquer espécie.

const TINTA = "#2b2438";

// ---------- Peças pequenas ----------

function Estrela({ x, y, s = 1, fill = "#ffd84d" }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -4 L1.2 -1.2 L4 0 L1.2 1.2 L0 4 L-1.2 1.2 L-4 0 L-1.2 -1.2Z"
      fill={fill}
    />
  );
}

function Pes({ c, y = 102, rx = 11 }) {
  return (
    <>
      <ellipse cx="44" cy={y} rx={rx} ry="6" fill={c.escuro} />
      <ellipse cx="76" cy={y} rx={rx} ry="6" fill={c.escuro} />
    </>
  );
}

function Rosto({ y, tela = false, boca = "sorriso" }) {
  const olho = tela ? "#7ff0ff" : TINTA;
  const bocaCor = tela ? "#7ff0ff" : TINTA;
  const bocas = {
    w: "M54 71 q3 4 6 0 q3 4 6 0",
    sorriso: "M54 71 q6 6 12 0",
  };

  return (
    <g transform={`translate(0 ${y - 62})`}>
      <ellipse cx="46" cy="62" rx="5" ry="6" fill={olho} />
      <ellipse cx="74" cy="62" rx="5" ry="6" fill={olho} />
      <circle cx="47.8" cy="59.6" r="2" fill="#fff" />
      <circle cx="75.8" cy="59.6" r="2" fill="#fff" />
      {!tela && (
        <>
          <ellipse cx="35" cy="72" rx="6" ry="3.6" fill="#ff8fb1" fillOpacity="0.6" />
          <ellipse cx="85" cy="72" rx="6" ry="3.6" fill="#ff8fb1" fillOpacity="0.6" />
        </>
      )}
      <path
        d={bocas[boca]}
        fill="none"
        stroke={bocaCor}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

// ---------- Espécies ----------
// Corpo recebe as props de pintura (fill, stroke...). O mesmo desenho também
// serve de máscara (clipPath) para a roupa não vazar para fora do corpo.

const ESPECIES_SVG = {
  Gato: {
    topo: 30,
    rosto: 62,
    pescoco: 86,
    boca: "w",
    Tras: ({ c }) => (
      <>
        <path d="M97 92 Q118 90 112 66" fill="none" stroke={c.escuro} strokeWidth="11" strokeLinecap="round" />
        <path d="M97 92 Q118 90 112 66" fill="none" stroke={c.base} strokeWidth="7" strokeLinecap="round" />
        <Pes c={c} />
        <path d="M27 46 L27 14 L54 33Z" fill={c.base} stroke={c.escuro} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M93 46 L93 14 L66 33Z" fill={c.base} stroke={c.escuro} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M33 38 L33 24 L45 33Z" fill="#ffb3c7" />
        <path d="M87 38 L87 24 L75 33Z" fill="#ffb3c7" />
      </>
    ),
    Corpo: (p) => <ellipse cx="60" cy="66" rx="38" ry="36" {...p} />,
    Frente: () => (
      <g stroke={TINTA} strokeWidth="1.6" strokeLinecap="round" opacity="0.55">
        <path d="M26 70 L14 67" />
        <path d="M26 75 L15 77" />
        <path d="M94 70 L106 67" />
        <path d="M94 75 L105 77" />
      </g>
    ),
  },

  "Dragão": {
    topo: 30,
    rosto: 62,
    pescoco: 86,
    boca: "sorriso",
    Tras: ({ c }) => (
      <>
        <path d="M97 92 Q118 96 114 76" fill="none" stroke={c.escuro} strokeWidth="11" strokeLinecap="round" />
        <path d="M97 92 Q118 96 114 76" fill="none" stroke={c.base} strokeWidth="7" strokeLinecap="round" />
        <path d="M110 72 L118 62 L120 78Z" fill="#ff9d5c" stroke="#e8703a" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M26 62 Q2 50 8 28 Q22 34 32 48Z" fill={c.escuro} />
        <path d="M94 62 Q118 50 112 28 Q98 34 88 48Z" fill={c.escuro} />
        <Pes c={c} />
        <path d="M38 38 L32 14 L52 31Z" fill="#fff3d6" stroke="#e0c58a" strokeWidth="2" strokeLinejoin="round" />
        <path d="M82 38 L88 14 L68 31Z" fill="#fff3d6" stroke="#e0c58a" strokeWidth="2" strokeLinejoin="round" />
      </>
    ),
    Corpo: (p) => <ellipse cx="60" cy="66" rx="38" ry="36" {...p} />,
    Frente: () => (
      <>
        <ellipse cx="60" cy="88" rx="20" ry="12" fill="#fff" fillOpacity="0.5" />
        <circle cx="56" cy="67" r="1.4" fill={TINTA} opacity="0.6" />
        <circle cx="64" cy="67" r="1.4" fill={TINTA} opacity="0.6" />
      </>
    ),
  },

  Polvo: {
    topo: 28,
    rosto: 54,
    pescoco: 78,
    boca: "sorriso",
    Tras: () => null,
    Corpo: (p) => (
      <>
        <ellipse cx="32" cy="97" rx="10" ry="12" {...p} />
        <ellipse cx="50" cy="101" rx="10" ry="11" {...p} />
        <ellipse cx="70" cy="101" rx="10" ry="11" {...p} />
        <ellipse cx="88" cy="97" rx="10" ry="12" {...p} />
        <ellipse cx="60" cy="59" rx="38" ry="31" {...p} />
      </>
    ),
    Frente: ({ c }) => (
      <>
        <circle cx="38" cy="44" r="3.4" fill={c.escuro} fillOpacity="0.35" />
        <circle cx="85" cy="40" r="2.6" fill={c.escuro} fillOpacity="0.35" />
        <circle cx="92" cy="52" r="1.8" fill={c.escuro} fillOpacity="0.35" />
      </>
    ),
  },

  "Robô": {
    topo: 28,
    rosto: 58,
    pescoco: 90,
    tela: true,
    boca: "sorriso",
    Tras: ({ c, comChapeu }) => (
      <>
        {/* A antena some quando há chapéu, para não atravessá-lo. */}
        {!comChapeu && (
          <>
            <line x1="60" y1="30" x2="60" y2="14" stroke={c.escuro} strokeWidth="4" strokeLinecap="round" />
            <circle cx="60" cy="12" r="5" fill="#ff6b6b" stroke="#c94545" strokeWidth="1.5" />
          </>
        )}
        <rect x="14" y="52" width="10" height="22" rx="4" fill={c.escuro} />
        <rect x="96" y="52" width="10" height="22" rx="4" fill={c.escuro} />
        <rect x="34" y="98" width="18" height="10" rx="4" fill={c.escuro} />
        <rect x="68" y="98" width="18" height="10" rx="4" fill={c.escuro} />
      </>
    ),
    Corpo: (p) => <rect x="22" y="28" width="76" height="74" rx="24" {...p} />,
    Frente: () => (
      <>
        <rect x="30" y="40" width="60" height="38" rx="14" fill="#232845" />
        <rect x="36" y="44" width="20" height="4" rx="2" fill="#fff" fillOpacity="0.18" />
      </>
    ),
  },

  Fantasma: {
    topo: 26,
    rosto: 58,
    pescoco: 84,
    boca: "sorriso",
    Tras: ({ c }) => (
      <>
        <ellipse cx="21" cy="76" rx="8" ry="11" transform="rotate(20 21 76)" fill={c.base} stroke={c.escuro} strokeWidth="2.5" />
        <ellipse cx="99" cy="76" rx="8" ry="11" transform="rotate(-20 99 76)" fill={c.base} stroke={c.escuro} strokeWidth="2.5" />
      </>
    ),
    Corpo: (p) => (
      <path
        d="M24 62 a36 36 0 0 1 72 0 V100 q-6 10 -12 0 q-6 -10 -12 0 q-6 10 -12 0 q-6 -10 -12 0 q-6 10 -12 0 q-6 -10 -12 0 Z"
        {...p}
      />
    ),
    Frente: () => (
      <ellipse cx="40" cy="40" rx="8" ry="4.5" transform="rotate(-30 40 40)" fill="#fff" fillOpacity="0.35" />
    ),
  },
};

// ---------- Chapéus (base em y = 40, topo da cabeça em y = 30) ----------

const CHAPEUS_SVG = {
  nenhum: () => null,

  mago: () => (
    <>
      <path d="M42 38 Q52 26 64 14 Q68 26 78 38Z" fill="#7c5cd6" stroke="#5b3fa0" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="60" cy="38" rx="30" ry="7" fill="#5b3fa0" />
      <rect x="45" y="31" width="32" height="5" rx="2" fill="#ffd84d" />
      <Estrela x="58" y="28" s="0.9" />
      <Estrela x="66" y="22" s="0.7" />
    </>
  ),

  pirata: () => (
    <>
      <path d="M26 42 Q60 8 94 42 Q60 33 26 42Z" fill="#2d2a3e" stroke="#ffd84d" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="60" cy="27" r="5" fill="#fff" />
      <circle cx="58" cy="26" r="1.2" fill="#2d2a3e" />
      <circle cx="62" cy="26" r="1.2" fill="#2d2a3e" />
      <rect x="57.5" y="29.5" width="5" height="2" rx="1" fill="#2d2a3e" />
    </>
  ),

  chef: () => (
    <>
      <circle cx="46" cy="28" r="10" fill="#fff" stroke="#d7dce8" strokeWidth="2" />
      <circle cx="74" cy="28" r="10" fill="#fff" stroke="#d7dce8" strokeWidth="2" />
      <circle cx="60" cy="22" r="12" fill="#fff" stroke="#d7dce8" strokeWidth="2" />
      <rect x="44" y="30" width="32" height="12" rx="3" fill="#fff" stroke="#d7dce8" strokeWidth="2" />
      <rect x="45" y="30" width="30" height="5" fill="#fff" />
    </>
  ),

  coroa: () => (
    <>
      <path d="M42 42 L42 22 L51 32 L60 16 L69 32 L78 22 L78 42Z" fill="#f5c542" stroke="#c99a1d" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="51" cy="37" r="2.6" fill="#ff5c8a" />
      <circle cx="60" cy="37" r="2.6" fill="#5cc8ff" />
      <circle cx="69" cy="37" r="2.6" fill="#ff5c8a" />
    </>
  ),

  festa: () => (
    <>
      <path d="M47 40 L60 12 L73 40Z" fill="#ff7eb6" stroke="#d9528f" strokeWidth="2" strokeLinejoin="round" />
      <path d="M52 30 L68 34" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      <path d="M55 22 L65 25" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      <circle cx="60" cy="12" r="4.5" fill="#ffd84d" />
    </>
  ),

  gorro: () => (
    <>
      <path d="M38 40 Q38 17 60 17 Q82 17 82 40Z" fill="#e5484d" stroke="#b63337" strokeWidth="2" strokeLinejoin="round" />
      <rect x="35" y="33" width="50" height="9" rx="4.5" fill="#f4a6a8" stroke="#b63337" strokeWidth="2" />
      <circle cx="60" cy="14" r="6" fill="#fff" stroke="#d7dce8" strokeWidth="1.5" />
    </>
  ),

  bone: () => (
    <>
      <path d="M40 40 Q42 18 62 18 Q82 18 82 40Z" fill="#4f9bd6" stroke="#2f72ad" strokeWidth="2" strokeLinejoin="round" />
      <path d="M76 38 Q102 36 102 45 Q86 47 72 42Z" fill="#2f72ad" />
      <circle cx="62" cy="18" r="3" fill="#2f72ad" />
    </>
  ),

  laco: () => (
    <>
      <path d="M80 36 L64 27 L64 45Z" fill="#ff5c8a" stroke="#d9345f" strokeWidth="2" strokeLinejoin="round" />
      <path d="M80 36 L96 27 L96 45Z" fill="#ff5c8a" stroke="#d9345f" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="80" cy="36" r="4.5" fill="#ff8fb1" stroke="#d9345f" strokeWidth="2" />
    </>
  ),
};

// ---------- Roupas (pescoço em y = 86) ----------
// Tras é desenhado atrás do corpo, Frente na frente (cortado pelo corpo).

const ROUPAS_SVG = {
  nenhuma: {},

  cachecol: {
    Frente: () => (
      <>
        <path d="M20 84 Q60 100 100 84 L100 95 Q60 111 20 95Z" fill="#e5484d" />
        <path d="M20 89.5 Q60 105.5 100 89.5" fill="none" stroke="#fff" strokeWidth="2.4" opacity="0.8" />
      </>
    ),
  },

  borboleta: {
    Frente: () => (
      <>
        <path d="M60 88 L44 79 L44 97Z" fill="#ff5c8a" stroke="#d9345f" strokeWidth="2" strokeLinejoin="round" />
        <path d="M60 88 L76 79 L76 97Z" fill="#ff5c8a" stroke="#d9345f" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="60" cy="88" r="4.5" fill="#d9345f" />
      </>
    ),
  },

  camiseta: {
    Frente: () => (
      <>
        <path d="M20 84 Q60 94 100 84 V112 H20Z" fill="#fff" />
        <rect x="20" y="92" width="80" height="3.4" fill="#3b6fd8" />
        <rect x="20" y="99" width="80" height="3.4" fill="#3b6fd8" />
        <rect x="20" y="106" width="80" height="3.4" fill="#3b6fd8" />
        <path d="M48 87 Q60 96 72 87" fill="none" stroke="#b8c4dc" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },

  macacao: {
    Frente: () => (
      <>
        <path d="M20 88 Q60 96 100 88 V112 H20Z" fill="#4a7bd0" />
        <line x1="46" y1="86" x2="39" y2="73" stroke="#4a7bd0" strokeWidth="6" strokeLinecap="round" />
        <line x1="74" y1="86" x2="81" y2="73" stroke="#4a7bd0" strokeWidth="6" strokeLinecap="round" />
        <rect x="44" y="84" width="32" height="24" rx="6" fill="#4a7bd0" stroke="#365fb0" strokeWidth="2" />
        <circle cx="46" cy="88" r="2.4" fill="#ffd84d" />
        <circle cx="74" cy="88" r="2.4" fill="#ffd84d" />
        <rect x="52" y="95" width="16" height="8" rx="2" fill="none" stroke="#365fb0" strokeWidth="1.8" />
      </>
    ),
  },

  moletom: {
    Frente: () => (
      <>
        <path d="M20 86 Q60 94 100 86 V112 H20Z" fill="#8b6fe0" />
        <path d="M36 84 Q60 100 84 84 Q84 94 60 102 Q36 94 36 84Z" fill="#a48bf0" stroke="#6f54c8" strokeWidth="2" strokeLinejoin="round" />
        <line x1="54" y1="95" x2="54" y2="106" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <line x1="66" y1="95" x2="66" y2="106" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <path d="M38 112 L46 104 H74 L82 112Z" fill="#7b5ed4" />
      </>
    ),
  },

  avental: {
    Frente: () => (
      <>
        <path d="M44 84 L76 84 L84 112 H36Z" fill="#fff" stroke="#d7dce8" strokeWidth="2" strokeLinejoin="round" />
        <path d="M50 85 Q60 78 70 85" fill="none" stroke="#d7dce8" strokeWidth="2" />
        <rect x="50" y="98" width="20" height="9" rx="2" fill="none" stroke="#d7dce8" strokeWidth="2" />
      </>
    ),
  },

  capa: {
    Tras: () => (
      <path d="M30 82 Q6 100 10 116 L110 116 Q114 100 90 82Z" fill="#c4303a" stroke="#8f1f27" strokeWidth="2" strokeLinejoin="round" />
    ),
    Frente: () => (
      <>
        <path d="M38 85 Q60 97 82 85" fill="none" stroke="#ffd84d" strokeWidth="3" strokeLinecap="round" />
        <circle cx="60" cy="92" r="4" fill="#ffd84d" stroke="#c99a1d" strokeWidth="1.5" />
      </>
    ),
  },
};

// ---------- Acessórios ----------
// "rosto" fica na altura dos olhos; "fone" acompanha a cabeça.

const ACESSORIOS_SVG = {
  nenhum: {},

  oculos: {
    rosto: () => (
      <g fill="none" stroke={TINTA} strokeWidth="2.5" strokeLinecap="round">
        <circle cx="46" cy="62" r="10" fill="#fff" fillOpacity="0.28" />
        <circle cx="74" cy="62" r="10" fill="#fff" fillOpacity="0.28" />
        <path d="M56 61 Q60 57 64 61" />
        <path d="M36 61 L29 59" />
        <path d="M84 61 L91 59" />
      </g>
    ),
  },

  sol: {
    rosto: () => (
      <>
        <rect x="35" y="53" width="22" height="15" rx="7" fill={TINTA} />
        <rect x="63" y="53" width="22" height="15" rx="7" fill={TINTA} />
        <path d="M57 59 Q60 56 63 59" fill="none" stroke={TINTA} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M35 59 L28 57 M85 59 L92 57" stroke={TINTA} strokeWidth="2.5" strokeLinecap="round" />
        <rect x="39" y="56" width="7" height="2.4" rx="1.2" fill="#fff" opacity="0.55" />
        <rect x="67" y="56" width="7" height="2.4" rx="1.2" fill="#fff" opacity="0.55" />
      </>
    ),
  },

  tapa: {
    rosto: () => (
      <>
        <path d="M28 50 L70 58 M78 58 L94 49" stroke={TINTA} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <ellipse cx="74" cy="62" rx="9" ry="8" fill={TINTA} />
      </>
    ),
  },

  fone: {
    cabeca: () => (
      <>
        <path d="M25 62 C25 20 95 20 95 62" fill="none" stroke="#3d3a52" strokeWidth="5" strokeLinecap="round" />
        <rect x="17" y="54" width="11" height="20" rx="5" fill="#ff5c8a" stroke="#3d3a52" strokeWidth="2.5" />
        <rect x="92" y="54" width="11" height="20" rx="5" fill="#ff5c8a" stroke="#3d3a52" strokeWidth="2.5" />
      </>
    ),
  },
};

// ---------- Componente ----------

function PetAvatar({ especie, visual, rotulo = "Criatura", tamanho = 96 }) {
  // useId gera ":r1:"; os dois-pontos atrapalham o url(#...) do SVG.
  const idMascara = `corpo-${useId().replace(/:/g, "")}`;

  const desenho = ESPECIES_SVG[especie] ?? ESPECIES_SVG.Gato;
  const v = normalizarVisual(visual, especie);
  const c = CORES.find((item) => item.id === v.cor);

  const Chapeu = CHAPEUS_SVG[v.chapeu];
  const roupa = ROUPAS_SVG[v.roupa];
  const acessorio = ACESSORIOS_SVG[v.acessorio];

  const dyTopo = desenho.topo - 30;
  const dyRosto = desenho.rosto - 62;
  const dyPescoco = desenho.pescoco - 86;
  const { Tras, Corpo, Frente } = desenho;

  return (
    <svg
      viewBox="0 0 120 120"
      width={tamanho}
      height={tamanho}
      role="img"
      aria-label={rotulo}
      focusable="false"
    >
      <defs>
        <clipPath id={idMascara}>
          <Corpo />
        </clipPath>
      </defs>

      {roupa.Tras && (
        <g transform={`translate(0 ${dyPescoco})`}>
          <roupa.Tras />
        </g>
      )}

      <Tras c={c} comChapeu={v.chapeu !== "nenhum"} />
      <Corpo fill={c.base} stroke={c.escuro} strokeWidth="2.5" />
      <Frente c={c} />
      <Rosto y={desenho.rosto} tela={desenho.tela} boca={desenho.boca} />

      {roupa.Frente && (
        <g clipPath={`url(#${idMascara})`}>
          <g transform={`translate(0 ${dyPescoco})`}>
            <roupa.Frente />
          </g>
        </g>
      )}

      {acessorio.cabeca && (
        <g transform={`translate(0 ${dyTopo})`}>
          <acessorio.cabeca />
        </g>
      )}

      {acessorio.rosto && (
        <g transform={`translate(0 ${dyRosto})`}>
          <acessorio.rosto />
        </g>
      )}

      <g transform={`translate(0 ${dyTopo})`}>
        <Chapeu />
      </g>
    </svg>
  );
}

export default PetAvatar;