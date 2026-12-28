import type { Tema } from '@/shared/tema/temas';

/** Igual ao Marcador do contrato, mais o que a lista de salvos mostra. */
export interface Marcador {
  experienciaId: string;
  revisaoId: string;
  posicao: number;
  titulo: string;
  tema: Tema;
}

export interface Intervalo {
  inicio: number;
  /** Fora do intervalo. */
  fim: number;
}

export function marcadoresNaPagina(marcadores: Marcador[], revisaoId: string, pagina: Intervalo): Marcador[] {
  return marcadores.filter(
    (m) => m.revisaoId === revisaoId && m.posicao >= pagina.inicio && m.posicao < pagina.fim,
  );
}

/** Marca a página ou, se já houver marca nela, retira. */
export function alternarMarcador(marcadores: Marcador[], novo: Marcador, pagina: Intervalo): Marcador[] {
  const naPagina = marcadoresNaPagina(marcadores, novo.revisaoId, pagina);
  return naPagina.length ? marcadores.filter((m) => !naPagina.includes(m)) : [...marcadores, novo];
}
