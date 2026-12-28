export const APARENCIAS = ['claro', 'sepia', 'escuro'] as const;
export type Aparencia = (typeof APARENCIAS)[number];

const CORES = {
  claro: {
    fundo: '#eef0ee',
    pagina: '#fdfcf9',
    tinta: '#1d2327',
    apagado: '#545d63',
    linha: '#d6d9d6',
    destaque: '#1f5673',
    sobre: '#ffffff',
    suave: '#e3edf1',
  },
  sepia: {
    fundo: '#e9dfcb',
    pagina: '#f5eeda',
    tinta: '#33291c',
    apagado: '#635440',
    linha: '#d5c6a6',
    destaque: '#7a4a1d',
    sobre: '#ffffff',
    suave: '#eadcba',
  },
  escuro: {
    fundo: '#111417',
    pagina: '#1a1f23',
    tinta: '#e8e6e1',
    apagado: '#a7b0b5',
    linha: '#343c42',
    destaque: '#8cc4e0',
    sobre: '#0f1a21',
    suave: '#22323b',
  },
} satisfies Record<Aparencia, Record<string, string>>;

export type Cores = (typeof CORES)['claro'];

export function coresDe(aparencia: Aparencia): Cores {
  return CORES[aparencia];
}

/** Variáveis CSS lidas por tailwind.config.js. */
export function variaveisDe(aparencia: Aparencia): Record<string, string> {
  return Object.fromEntries(Object.entries(CORES[aparencia]).map(([nome, cor]) => [`--${nome}`, cor]));
}
