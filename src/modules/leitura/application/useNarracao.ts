import * as Speech from 'expo-speech';
import { useCallback, useEffect, useRef, useState } from 'react';

import type { PaginaDeLeitura } from '../domain/paginacao';
import { dividirEmFrases } from '../domain/texto';

type Estado = 'parada' | 'lendo' | 'indisponivel';

/** Lê em voz alta, com a voz do aparelho, da página atual até o fim, virando as páginas. */
export function useNarracao(
  paginas: PaginaDeLeitura[],
  idioma: string,
  aoMudarDePagina: (pagina: number) => void,
) {
  const [estado, setEstado] = useState<Estado>('parada');
  /** Muda a cada início ou parada: respostas atrasadas de uma leitura anterior são ignoradas. */
  const leitura = useRef(0);

  const parar = useCallback(() => {
    leitura.current += 1;
    setEstado('parada');
    void Speech.stop();
  }, []);

  useEffect(
    () => () => {
      leitura.current += 1;
      void Speech.stop();
    },
    [],
  );

  const ouvir = (daPagina: number) => {
    const esta = ++leitura.current;
    const valendo = () => esta === leitura.current;
    const falhar = () => {
      if (valendo()) setEstado('indisponivel');
    };
    const frases = paginas
      .slice(daPagina)
      .flatMap((p, i) =>
        p.blocos.flatMap((b) => dividirEmFrases(b.texto)).map((texto) => ({ texto, pagina: daPagina + i })),
      );
    setEstado('lendo');
    const falar = (i: number) => {
      const frase = frases[i];
      if (!valendo()) return;
      if (!frase) {
        setEstado('parada');
        return;
      }
      if (i > 0 && frases[i - 1]!.pagina !== frase.pagina) aoMudarDePagina(frase.pagina);
      try {
        Speech.speak(frase.texto, { language: idioma, onDone: () => falar(i + 1), onError: falhar });
      } catch {
        falhar();
      }
    };
    falar(0);
  };

  return { estado, ouvir, parar };
}
