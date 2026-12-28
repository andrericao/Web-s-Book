import { Platform, Text, type TextStyle, View } from 'react-native';

import { useCores } from '@/shared/tema/preferenciaDeTema';

export const ESPACO_ENTRE_PARAGRAFOS = 14;

/** Na web, o `lang` escolhe a voz e a hifenização certas; no iOS, a voz. */
function idiomaDoTexto(idioma?: string) {
  return Platform.OS === 'web' ? { lang: idioma } : { accessibilityLanguage: idioma };
}

export function Paragrafo({ texto, estilo, idioma }: { texto: string; estilo: TextStyle; idioma?: string }) {
  const cores = useCores();
  return (
    <Text style={[estilo, { color: cores.tinta, textAlign: 'justify' }]} {...idiomaDoTexto(idioma)}>
      {texto}
    </Text>
  );
}

interface PropsDoTitulo {
  titulo: string;
  tema: string;
  estilo: TextStyle;
  corDoTema?: string;
  aoTocarNoTema?: () => void;
}

/** Só na primeira página: o tema e, abaixo, o título grande. */
export function TituloDaHistoria({ titulo, tema, estilo, corDoTema, aoTocarNoTema }: PropsDoTitulo) {
  const cores = useCores();
  const tamanho = (estilo.fontSize ?? 18) * 1.4;
  return (
    <View className="pb-5">
      <Text
        role={aoTocarNoTema ? 'link' : undefined}
        onPress={aoTocarNoTema}
        className="pb-1.5 font-texto-forte text-[13px] uppercase leading-5 tracking-widest"
        style={{ color: corDoTema }}
      >
        {tema}
      </Text>
      <Text
        role="heading"
        className="font-livro-forte"
        style={{ color: cores.tinta, fontSize: tamanho, lineHeight: Math.round(tamanho * 1.3) }}
      >
        {titulo}
      </Text>
    </View>
  );
}
