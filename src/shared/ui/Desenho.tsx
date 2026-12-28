import { View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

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

/** Marca d'água do tema, no pé do sumário e das páginas de leitura. Surge aos poucos, de cima para baixo. */
export function MarcaDagua({ tema }: { tema: Tema }) {
  const cores = useCores();
  const corDoTema = useCoresDosTemas()[tema];
  return (
    <>
      <Svg viewBox="0 0 400 260" width="100%" height="100%" preserveAspectRatio="xMaxYMax slice" aria-hidden>
        <G fill={corDoTema}>
          <Formas formas={ONDAS} />
          <Formas formas={MARCAS_DAGUA[tema]} />
        </G>
      </Svg>
      {/* Véu da cor da página, à parte: numa máscara, o corte da tela larga ficaria seco. */}
      <View className="absolute inset-0" aria-hidden>
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="veu" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={cores.pagina} stopOpacity="1" />
              <Stop offset="0.45" stopColor={cores.pagina} stopOpacity="0" />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#veu)" />
        </Svg>
      </View>
    </>
  );
}
