import { useAparencia } from './preferenciaDeTema';
import type { Aparencia } from './tokens';

/** Temas do livro, na ordem das colunas. */
export const TEMAS = [
  'dinheiro',
  'carreira',
  'familia',
  'relacionamentos',
  'saude-emocional',
  'estudos',
] as const;
export type Tema = (typeof TEMAS)[number];

const CLARO: Record<Tema, string> = {
  dinheiro: '#1f5673',
  carreira: '#5b3a6e',
  familia: '#2f5d46',
  relacionamentos: '#9a2f52',
  'saude-emocional': '#0e6666',
  estudos: '#855300',
};

const ESCURO: Record<Tema, string> = {
  dinheiro: '#8cc4e0',
  carreira: '#c3a6d8',
  familia: '#93c9a8',
  relacionamentos: '#e6a0b4',
  'saude-emocional': '#7fcaca',
  estudos: '#d9b36c',
};

export function ehTema(valor: unknown): valor is Tema {
  return TEMAS.some((tema) => tema === valor);
}

export function coresDosTemas(aparencia: Aparencia): Record<Tema, string> {
  return aparencia === 'escuro' ? ESCURO : CLARO;
}

export function useCoresDosTemas(): Record<Tema, string> {
  return coresDosTemas(useAparencia());
}
