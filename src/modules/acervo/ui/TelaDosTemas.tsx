import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { useCores } from '@/shared/tema/preferenciaDeTema';
import { TEMAS, useCoresDosTemas } from '@/shared/tema/temas';
import { Icone } from '@/shared/ui/Icone';
import { Moldura } from '@/shared/ui/Moldura';

/** Letras em pé, uma sobre a outra. O nome acessível fica no botão. */
function NomeNaVertical({ nome, cor }: { nome: string; cor: string }) {
  return (
    <View className="items-center" aria-hidden>
      {[...nome.toLocaleUpperCase()].map((letra, i) => (
        <Text key={i} className="font-livro-forte text-[22px]" style={{ color: cor, lineHeight: 26 }}>
          {letra}
        </Text>
      ))}
    </View>
  );
}

/** O livro: uma coluna colorida por tema. */
export function TelaDosTemas() {
  const { t } = useTranslation();
  const router = useRouter();
  const cores = useCores();
  const coresDosTemas = useCoresDosTemas();
  return (
    <Moldura>
      <ScrollView contentContainerClassName="grow">
        <View role="group" aria-label={t('livro.temas')} className="grow flex-row">
          {TEMAS.map((tema) => (
            <Pressable
              key={tema}
              role="link"
              accessibilityLabel={t(`temas.${tema}`)}
              onPress={() => router.push({ pathname: '/livro/[tema]', params: { tema } })}
              className="min-w-0 flex-1 items-center gap-4 py-5"
              style={{ backgroundColor: coresDosTemas[tema] }}
            >
              <Icone nome={{ tema }} cor={cores.pagina} tamanho={24} />
              <NomeNaVertical nome={t(`temas.${tema}`)} cor={cores.pagina} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </Moldura>
  );
}
