import type { Tema } from '@/shared/tema/temas';

export interface Parte {
  tema: Tema;
  nome: string;
  disponivel: boolean;
}

export interface Capitulo {
  id: string;
  tema: Tema;
  titulo: string;
  totalExperiencias?: number;
}

export interface Autor {
  anonimo: boolean;
  id?: string;
  nome?: string;
}

export type Selo = 'VIVENCIA' | 'TESTADO' | 'VALIDADO' | 'CONSENSO' | 'CONTESTADO';

export interface ExperienciaResumo {
  id: string;
  tema: Tema;
  capituloId?: string;
  titulo: string;
  licao?: string;
  autor: Autor;
  selos: Selo[];
  publicadaEm?: string;
}

export interface Numeros {
  visualizacoes?: number;
  mediaEstrelas?: number;
  assinaturas?: number;
  comentarios?: number;
}

export interface Experiencia extends ExperienciaResumo {
  revisaoId: string;
  historia: string;
  ensinamentos?: string;
  idioma?: string;
  numeros: Numeros;
}

export interface Pagina<T> {
  itens: T[];
  pagina: number;
  tamanho: number;
  total: number;
}

export interface FiltroDeExperiencias {
  tema?: Tema;
  capituloId?: string;
  page?: number;
  size?: number;
}

export interface AcervoRepository {
  partes(): Promise<Parte[]>;
  capitulos(tema: Tema): Promise<Capitulo[]>;
  experiencias(filtro: FiltroDeExperiencias): Promise<Pagina<ExperienciaResumo>>;
  experiencia(id: string): Promise<Experiencia>;
}
