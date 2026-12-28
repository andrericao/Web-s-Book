import Svg, { Path } from 'react-native-svg';

import type { Tema } from '@/shared/tema/temas';

import { ICONES_DOS_TEMAS } from './desenhos';

const TRACOS = {
  sol: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19',
  lua: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  livro: 'M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14',
  mentoria: 'M4 5h16v11H9l-5 4z',
  escrever: 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3',
  revisar: 'M4 12l5 5L20 6',
  entrar: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21q1-6 8-6t8 6',
  voltar: 'M15 4l-8 8 8 8',
  sumario: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  ouvir: 'M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6',
  salvos: 'M6 3h13v18H6zM6 7H4M6 12H4M6 17H4M13 3v8l2-2 2 2V3',
  marcar: 'M7 3h10v18l-5-4-5 4z',
  letra: 'M3 19l5-14 5 14M5 14h6M15 19v-5q0-3 3-3t3 3v5M15 16h6',
};

export type NomeDoIcone = keyof typeof TRACOS;

interface Props {
  nome: NomeDoIcone | { tema: Tema };
  cor: string;
  tamanho?: number;
}

/** Sempre decorativo: quem dá o nome é o botão ou o texto ao lado. */
export function Icone({ nome, cor, tamanho = 22 }: Props) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 24 24" aria-hidden>
      <Path
        d={typeof nome === 'string' ? TRACOS[nome] : ICONES_DOS_TEMAS[nome.tema]}
        fill="none"
        stroke={cor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
