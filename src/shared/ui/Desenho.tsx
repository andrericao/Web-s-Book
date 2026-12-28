import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Mask, Path, Rect, Stop } from 'react-native-svg';

import { useCores } from '@/shared/tema/preferenciaDeTema';
import { type Tema, useCoresDosTemas } from '@/shared/tema/temas';

import { DESENHOS, type Forma, MARCAS_DAGUA, ONDAS } from './desenhos';

const COMPONENTES = { path: Path, ellipse: Ellipse, circle: Circle, rect: Rect };

function Formas({ formas, corDoTraco }: { formas: Forma[]; corDoTraco?: string }) {
  return formas.map(({ tipo, cor, opacidade, ...medidas }, i) => {
    const Componente = COMPONENTES[tipo];
    return <Componente key={i} {...medidas} opacity={opacidade} stroke={cor ? corDoTraco : undefined} />;
  });
}

/** Desenho do tema na página de entrada, no lugar da foto. */
export function Desenho({ tema }: { tema: Tema }) {
  const cores = useCores();
  const corDoTema = useCoresDosTemas()[tema];
  return (
    <Svg viewBox="0 0 320 170" width="100%" height="100%" aria-hidden>
      <G fill="none" stroke={cores.tinta} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
        <Formas formas={DESENHOS[tema]} corDoTraco={corDoTema} />
      </G>
    </Svg>
  );
}

/** Marca d'água do tema, no pé do sumário e das páginas de leitura. */
export function MarcaDagua({ tema }: { tema: Tema }) {
  const corDoTema = useCoresDosTemas()[tema];
  return (
    <Svg viewBox="0 0 400 260" width="100%" height="100%" preserveAspectRatio="xMaxYMax slice" aria-hidden>
      <Defs>
        <LinearGradient id="surgir" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#fff" stopOpacity="0" />
          <Stop offset="0.45" stopColor="#fff" stopOpacity="1" />
        </LinearGradient>
        <Mask id="mascara" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="260">
          <Rect width="400" height="260" fill="url(#surgir)" />
        </Mask>
      </Defs>
      <G fill={corDoTema} mask="url(#mascara)">
        <Formas formas={ONDAS} />
        <Formas formas={MARCAS_DAGUA[tema]} />
      </G>
    </Svg>
  );
}
