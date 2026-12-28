import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { type GestureResponderEvent, View } from 'react-native';

import { useCores } from '@/shared/tema/preferenciaDeTema';

interface Props {
  pagina: number;
  total: number;
  irPara: (pagina: number) => void;
}

/** Tocar ou arrastar na barra leva à página. */
export function BarraDePaginas({ pagina, total, irPara }: Props) {
  const { t } = useTranslation();
  const cores = useCores();
  const [largura, setLargura] = useState(0);
  const lido = total > 1 ? pagina / (total - 1) : 1;
  const mover = (e: GestureResponderEvent) => {
    if (!largura) return;
    const parte = Math.min(1, Math.max(0, e.nativeEvent.locationX / largura));
    irPara(Math.round(parte * (total - 1)));
  };
  return (
    <View
      testID="barra-de-paginas"
      role="slider"
      focusable
      accessible
      accessibilityLabel={t('leitura.irParaPagina')}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={pagina + 1}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => irPara(pagina + (e.nativeEvent.actionName === 'increment' ? 1 : -1))}
      onLayout={(e) => setLargura(e.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => true}
      onResponderGrant={mover}
      onResponderMove={mover}
      className="h-11 cursor-pointer justify-center"
    >
      <View className="pointer-events-none h-1.5 rounded-full" style={{ backgroundColor: cores.linha }}>
        <View className="h-1.5 rounded-full bg-destaque" style={{ width: `${lido * 100}%` }} />
        <View
          className="absolute -top-[5px] -ml-2 h-4 w-4 rounded-full bg-destaque"
          style={{ left: `${lido * 100}%` }}
        />
      </View>
    </View>
  );
}
