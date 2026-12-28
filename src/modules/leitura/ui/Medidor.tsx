import { useState } from 'react';
import { type LayoutChangeEvent, type TextStyle, View } from 'react-native';

import type { Bloco } from '../domain/texto';
import { Paragrafo, TituloDaHistoria } from './TextoDaPagina';

export interface AlturasMedidas {
  blocos: number[];
  titulo: number;
}

interface Props {
  blocos: Bloco[];
  titulo: string;
  tema: string;
  estilo: TextStyle;
  idioma?: string;
  aoMedir: (alturas: AlturasMedidas) => void;
}

/** Desenha o texto fora da vista para saber a altura de cada parágrafo e do título. */
export function Medidor({ blocos, titulo, tema, estilo, idioma, aoMedir }: Props) {
  const [alturas] = useState(() => new Map<number | 'titulo', number>());
  const medir = (chave: number | 'titulo') => (e: LayoutChangeEvent) => {
    alturas.set(chave, e.nativeEvent.layout.height);
    if (alturas.size <= blocos.length) return;
    aoMedir({ blocos: blocos.map((_, i) => alturas.get(i)!), titulo: alturas.get('titulo')! });
  };
  return (
    <View className="pointer-events-none absolute inset-x-0 top-0 opacity-0" aria-hidden testID="medidor">
      <View onLayout={medir('titulo')} testID="medir-titulo">
        <TituloDaHistoria titulo={titulo} tema={tema} estilo={estilo} />
      </View>
      {blocos.map((bloco, i) => (
        <View key={bloco.inicio} onLayout={medir(i)} testID={`medir-${i}`}>
          <Paragrafo texto={bloco.texto} estilo={estilo} idioma={idioma} />
        </View>
      ))}
    </View>
  );
}
