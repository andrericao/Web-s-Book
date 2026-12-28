import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useCores } from '@/shared/tema/preferenciaDeTema';
import { type Tema, useCoresDosTemas } from '@/shared/tema/temas';

/** Dobra na cor do tema, no canto superior direito de quem a contém. */
export function Orelha({ tema, tamanho = 28 }: { tema: Tema; tamanho?: number }) {
  const cores = useCores();
  const corDoTema = useCoresDosTemas()[tema];
  return (
    <View className="pointer-events-none absolute -right-px -top-px" aria-hidden>
      <Svg width={tamanho} height={tamanho} viewBox="0 0 24 24">
        <Path d="M0 0H24V24z" fill={cores.fundo} />
        <Path d="M0 0V20Q0 24 4 24H24z" fill={corDoTema} />
      </Svg>
    </View>
  );
}
