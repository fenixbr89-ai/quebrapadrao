import React from 'react';

// Glifos SVG (viewBox 0 0 100 100). Cor única, preenchimento + traço.
type G = React.FC<{ cor: string }>;

const traco = (cor: string, w = 8) => ({
  fill: 'none',
  stroke: cor,
  strokeWidth: w,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

export const glifos = {
  alerta: (({ cor }) => (
    <>
      <path d="M50 12 L90 84 H10 Z" fill={cor} stroke={cor} strokeWidth={8} strokeLinejoin="round" />
      <rect x={45} y={36} width={10} height={28} rx={5} fill="var(--fundo-glifo, #c62828)" />
      <circle cx={50} cy={74} r={6} fill="var(--fundo-glifo, #c62828)" />
    </>
  )) as G,
  cadeado: (({ cor }) => (
    <>
      <path d="M32 46 V34 a18 18 0 0 1 36 0 V46" {...traco(cor, 9)} />
      <rect x={22} y={44} width={56} height={42} rx={10} fill={cor} />
      <circle cx={50} cy={62} r={6} fill="var(--fundo-glifo, #c62828)" />
      <rect x={47} y={62} width={6} height={13} rx={3} fill="var(--fundo-glifo, #c62828)" />
    </>
  )) as G,
  livro: (({ cor }) => (
    <>
      <path d="M50 26 C40 18 24 18 12 22 V80 C24 76 40 76 50 84 Z" fill={cor} />
      <path d="M50 26 C60 18 76 18 88 22 V80 C76 76 60 76 50 84 Z" fill={cor} opacity={0.82} />
    </>
  )) as G,
  capelo: (({ cor }) => (
    <>
      <path d="M50 20 L94 40 L50 60 L6 40 Z" fill={cor} />
      <path d="M26 50 V70 C36 80 64 80 74 70 V50 L50 61 Z" fill={cor} />
      <path d="M86 44 V68" {...traco(cor, 5)} />
      <circle cx={86} cy={72} r={5} fill={cor} />
    </>
  )) as G,
  escola: (({ cor }) => (
    <>
      <path d="M50 10 L88 34 H12 Z" fill={cor} />
      <rect x={18} y={38} width={64} height={46} rx={3} fill={cor} />
      <rect x={42} y={58} width={16} height={26} fill="var(--fundo-glifo, #eee)" />
      <rect x={26} y={46} width={12} height={10} fill="var(--fundo-glifo, #eee)" />
      <rect x={62} y={46} width={12} height={10} fill="var(--fundo-glifo, #eee)" />
    </>
  )) as G,
  cruz: (({ cor }) => <path d="M38 12 H62 V38 H88 V62 H62 V88 H38 V62 H12 V38 H38 Z" fill={cor} />) as G,
  voz: (({ cor }) => (
    <>
      <rect x={36} y={10} width={28} height={50} rx={14} fill={cor} />
      <path d="M24 46 C24 76 76 76 76 46" {...traco(cor, 7)} />
      <path d="M50 72 V88 M36 88 H64" {...traco(cor, 7)} />
    </>
  )) as G,
  'voz-riscada': (({ cor }) => (
    <>
      <rect x={36} y={10} width={28} height={50} rx={14} fill={cor} />
      <path d="M24 46 C24 76 76 76 76 46" {...traco(cor, 7)} />
      <path d="M50 72 V88 M36 88 H64" {...traco(cor, 7)} />
      <path d="M14 14 L86 86" stroke="var(--fundo-glifo, #c62828)" strokeWidth={16} strokeLinecap="round" />
      <path d="M14 14 L86 86" {...traco(cor, 7)} />
    </>
  )) as G,
  documento: (({ cor }) => (
    <>
      <path d="M22 8 H62 L80 26 V92 H22 Z" fill={cor} />
      <path d="M32 42 H70 M32 56 H70 M32 70 H56" stroke="var(--fundo-glifo, #eee)" strokeWidth={6} strokeLinecap="round" />
    </>
  )) as G,
  estetoscopio: (({ cor }) => (
    <>
      <path d="M26 12 V40 a18 18 0 0 0 36 0 V12" {...traco(cor, 8)} />
      <path d="M44 58 V70 a16 16 0 0 0 32 0 V60" {...traco(cor, 8)} />
      <circle cx={76} cy={52} r={11} fill={cor} />
    </>
  )) as G,
  globo: (({ cor }) => (
    <>
      <circle cx={50} cy={50} r={38} {...traco(cor, 7)} />
      <ellipse cx={50} cy={50} rx={16} ry={38} {...traco(cor, 6)} />
      <path d="M12 50 H88 M18 30 H82 M18 70 H82" {...traco(cor, 5)} />
    </>
  )) as G,
  check: (({ cor }) => <path d="M18 52 L40 74 L84 28" {...traco(cor, 13)} />) as G,
  x: (({ cor }) => <path d="M22 22 L78 78 M78 22 L22 78" {...traco(cor, 13)} />) as G,
  pessoa: (({ cor }) => (
    <>
      <circle cx={50} cy={28} r={16} fill={cor} />
      <path d="M20 90 C20 58 80 58 80 90 Z" fill={cor} />
    </>
  )) as G,
  mulher: (({ cor }) => (
    <>
      <path d="M50 8 C30 8 24 26 26 44 C28 60 20 72 14 92 H86 C80 72 72 60 74 44 C76 26 70 8 50 8 Z" fill={cor} />
      <ellipse cx={50} cy={36} rx={13} ry={15} fill="var(--fundo-glifo, #eee)" />
    </>
  )) as G,
  relogio: (({ cor }) => (
    <>
      <circle cx={50} cy={50} r={38} {...traco(cor, 8)} />
      <path d="M50 26 V50 L66 60" {...traco(cor, 8)} />
    </>
  )) as G,
  interrogacao: (({ cor }) => (
    <>
      <path d="M32 34 a18 18 0 1 1 26 16 c-6 4 -8 8 -8 16" {...traco(cor, 11)} />
      <circle cx={50} cy={84} r={7} fill={cor} />
    </>
  )) as G,
  bandeira: (({ cor }) => (
    <>
      <path d="M22 10 V92" {...traco(cor, 8)} />
      <path d="M26 14 C46 6 58 24 82 14 V54 C58 64 46 46 26 54 Z" fill={cor} />
    </>
  )) as G,
  borracha: (({ cor }) => (
    <>
      <path d="M14 64 L54 24 L84 54 L56 82 H32 Z" fill={cor} />
      <path d="M34 44 L64 74" stroke="var(--fundo-glifo, #eee)" strokeWidth={6} />
      <path d="M56 86 H90" {...traco(cor, 6)} />
    </>
  )) as G,
  balanca: (({ cor }) => (
    <>
      <path d="M50 12 V86 M30 88 H70 M18 26 H82" {...traco(cor, 6)} />
      <path d="M18 26 L6 56 H30 Z M82 26 L70 56 H94 Z" fill="none" stroke={cor} strokeWidth={5} strokeLinejoin="round" />
      <path d="M4 56 a14 10 0 0 0 28 0 Z M68 56 a14 10 0 0 0 28 0 Z" fill={cor} />
    </>
  )) as G,
  aviao: (({ cor }) => <path d="M50 6 C55 6 56 14 56 22 V40 L90 60 V68 L56 58 V78 L66 86 V92 L50 87 L34 92 V86 L44 78 V58 L10 68 V60 L44 40 V22 C44 14 45 6 50 6 Z" fill={cor} />) as G,
  janela: (({ cor }) => (
    <>
      <rect x={16} y={12} width={68} height={76} rx={4} {...traco(cor, 7)} />
      <path d="M50 12 V88 M16 50 H84" {...traco(cor, 6)} />
    </>
  )) as G,
  tesoura: (({ cor }) => (
    <>
      <circle cx={28} cy={74} r={12} {...traco(cor, 7)} />
      <circle cx={72} cy={74} r={12} {...traco(cor, 7)} />
      <path d="M36 64 L74 12 M64 64 L26 12" {...traco(cor, 7)} />
    </>
  )) as G,
  terremoto: (({ cor }) => <path d="M4 56 H22 L30 30 L42 82 L54 18 L64 70 L72 46 H96" {...traco(cor, 7)} />) as G,
  carro: (({ cor }) => (
    <>
      <path d="M12 60 L20 36 C22 30 26 28 32 28 H68 C74 28 78 30 80 36 L88 60 V76 H12 Z" fill={cor} />
      <rect x={26} y={36} width={48} height={16} rx={3} fill="var(--fundo-glifo, #eee)" />
      <circle cx={30} cy={78} r={9} fill={cor} />
      <circle cx={70} cy={78} r={9} fill={cor} />
    </>
  )) as G,
  casa: (({ cor }) => (
    <>
      <path d="M10 48 L50 14 L90 48" {...traco(cor, 8)} />
      <path d="M22 42 V86 H78 V42" fill={cor} />
      <rect x={42} y={60} width={16} height={26} fill="var(--fundo-glifo, #eee)" />
    </>
  )) as G,
} satisfies Record<string, G>;

export type NomeGlifo = keyof typeof glifos;

export const Glifo: React.FC<{ nome: NomeGlifo; cor: string; tamanho: number; fundo?: string }> = ({
  nome,
  cor,
  tamanho,
  fundo,
}) => {
  const C = glifos[nome];
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 100 100"
      style={{ ['--fundo-glifo' as string]: fundo ?? '#eee', overflow: 'visible' }}
    >
      <C cor={cor} />
    </svg>
  );
};
