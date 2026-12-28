import { Pressable, Text, type TextStyle } from 'react-native';

interface Props {
  titulo: string;
  aoTocar: () => void;
  /** Botão de escolha: ligado fica com a cor principal. */
  ligado?: boolean;
  grande?: boolean;
  estiloDoTexto?: TextStyle;
  rotulo?: string;
}

export function Botao({ titulo, aoTocar, ligado, grande, estiloDoTexto, rotulo }: Props) {
  const principal = ligado || grande;
  return (
    <Pressable
      role="button"
      accessibilityLabel={rotulo ?? titulo}
      aria-selected={ligado}
      onPress={aoTocar}
      className={`items-center justify-center border ${grande ? 'min-h-14 rounded-xl px-7' : 'min-h-11 rounded-lg px-3.5'} ${
        principal ? 'border-destaque bg-destaque' : 'border-linha bg-pagina'
      }`}
    >
      <Text
        className={`${grande ? 'text-[17px]' : 'text-[15px]'} ${
          principal ? 'font-texto-forte text-sobre' : 'font-texto text-tinta'
        }`}
        style={estiloDoTexto}
      >
        {titulo}
      </Text>
    </Pressable>
  );
}
