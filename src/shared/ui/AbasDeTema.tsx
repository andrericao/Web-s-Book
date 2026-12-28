import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { useCores } from '@/shared/tema/preferenciaDeTema';
import { type Tema, TEMAS, useCoresDosTemas } from '@/shared/tema/temas';

import { Icone } from './Icone';

/** Atalhos na borda direita para o sumário de cada tema. Só o selecionado tem fundo. */
export function AbasDeTema({ atual, aoEscolher }: { atual: Tema; aoEscolher: (tema: Tema) => void }) {
  const { t } = useTranslation();
  const cores = useCores();
  const coresDosTemas = useCoresDosTemas();
  return (
    <View role="group" aria-label={t('livro.temas')} className="items-end gap-1">
      {TEMAS.map((tema) => {
        const selecionado = tema === atual;
        return (
          <Pressable
            key={tema}
            role="button"
            accessibilityLabel={t('livro.sumarioDe', { tema: t(`temas.${tema}`) })}
            aria-selected={selecionado}
            onPress={() => aoEscolher(tema)}
            className="h-[52px] w-12 items-center justify-center rounded-l-lg"
            style={{
              backgroundColor: selecionado ? coresDosTemas[tema] : 'transparent',
              opacity: selecionado ? 1 : 0.45,
            }}
          >
            <Icone nome={{ tema }} cor={selecionado ? cores.pagina : cores.apagado} tamanho={18} />
          </Pressable>
        );
      })}
    </View>
  );
}
