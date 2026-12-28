import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, PanResponder, Platform } from 'react-native';

import { useMovimentoReduzido } from '@/shared/ui/useMovimentoReduzido';

const DISTANCIA_PARA_VIRAR = 60;
const INICIO_DO_ARRASTO = 16;
const DURACAO_MS = 400;

/** Folhear: a página nova se abre a partir da lombada. Respeita a opção de reduzir movimento. */
export function useAnimacaoDeVirada(pagina: number) {
  const reduzido = useMovimentoReduzido();
  const [progresso] = useState(() => new Animated.Value(1));
  const anterior = useRef(pagina);
  useEffect(() => {
    if (anterior.current === pagina) return;
    anterior.current = pagina;
    if (reduzido) return;
    progresso.setValue(0);
    const animacao = Animated.timing(progresso, {
      toValue: 1,
      duration: DURACAO_MS,
      easing: Easing.out(Easing.ease),
      useNativeDriver: Platform.OS !== 'web',
    });
    animacao.start();
    return () => {
      animacao.stop();
      progresso.setValue(1);
    };
  }, [pagina, progresso, reduzido]);
  return {
    opacity: progresso.interpolate({ inputRange: [0, 1], outputRange: [0.35, 1] }),
    transformOrigin: 'left',
    transform: [
      { perspective: 1200 },
      { rotateY: progresso.interpolate({ inputRange: [0, 1], outputRange: ['22deg', '0deg'] }) },
    ],
  };
}

/** Arrastar para o lado vira a página. O arrasto para cima e para baixo continua rolando. */
export function useArrasto(virar: (passo: 1 | -1) => void) {
  const virarAtual = useRef(virar);
  useEffect(() => {
    virarAtual.current = virar;
  }, [virar]);
  const arrastou = useRef(false);
  const gestos = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponderCapture: () => {
          arrastou.current = false;
          return false;
        },
        onMoveShouldSetPanResponderCapture: (_, g) =>
          Math.abs(g.dx) > INICIO_DO_ARRASTO && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
        onPanResponderGrant: () => {
          arrastou.current = true;
        },
        onPanResponderRelease: (_, g) => {
          if (Math.abs(g.dx) >= DISTANCIA_PARA_VIRAR) virarAtual.current(g.dx < 0 ? 1 : -1);
        },
      }).panHandlers,
    [],
  );
  /** Na web, soltar o mouse depois de arrastar também conta como toque: este não deve contar. */
  const foiToque = () => !arrastou.current;
  return { gestos, foiToque };
}
