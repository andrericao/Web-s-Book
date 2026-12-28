import { useRouter } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { escolherIdioma } from '@/shared/i18n/i18n';
import { IDIOMAS } from '@/shared/i18n/idiomas';
import { useAparencia, useCores, usePreferenciaDeTema } from '@/shared/tema/preferenciaDeTema';
import { TEMAS, useCoresDosTemas } from '@/shared/tema/temas';

import { Icone, type NomeDoIcone } from './Icone';

const EM_BREVE = ['mentoria', 'escrever', 'revisar', 'entrar'] as const satisfies NomeDoIcone[];

/** Seis linhas com as cores dos temas, de cima a baixo: a marca do produto. */
function BordaColorida() {
  const cores = useCoresDosTemas();
  return (
    <View className="pointer-events-none absolute inset-y-0 right-0 z-30 flex-row gap-0.5" aria-hidden>
      {TEMAS.map((tema) => (
        <View key={tema} className="w-0.5" style={{ backgroundColor: cores[tema] }} />
      ))}
    </View>
  );
}

function Cabecalho({ aberto, abrir }: { aberto: Painel; abrir: (painel: Painel) => void }) {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const cores = useCores();
  const escuro = useAparencia() === 'escuro';
  const escolherTema = usePreferenciaDeTema((s) => s.escolher);
  const alternar = (painel: Painel) => abrir(aberto === painel ? null : painel);
  const itemDoPainel = 'min-h-11 flex-row items-center gap-3 rounded-lg px-3.5';

  return (
    <View role="banner" className="z-20 flex-row items-center border-b border-linha bg-pagina px-4 py-3">
      <Pressable role="link" onPress={() => router.navigate('/')} className="mr-auto h-11 justify-center">
        <Text className="font-livro-forte text-[22px] text-tinta">Web&apos;s Book</Text>
      </Pressable>
      <Pressable
        role="button"
        accessibilityLabel={t('cabecalho.idioma')}
        aria-expanded={aberto === 'idioma'}
        onPress={() => alternar('idioma')}
        className="h-11 min-w-11 items-center justify-center"
      >
        <Text className="font-texto text-[15px] text-tinta">{i18n.language.slice(0, 2).toUpperCase()}</Text>
      </Pressable>
      <Pressable
        role="button"
        accessibilityLabel={t(escuro ? 'cabecalho.usarClaro' : 'cabecalho.usarEscuro')}
        onPress={() => escolherTema(escuro ? 'claro' : 'escuro')}
        className="h-11 w-11 items-center justify-center"
      >
        <Icone nome={escuro ? 'sol' : 'lua'} cor={cores.tinta} tamanho={20} />
      </Pressable>
      <Pressable
        role="button"
        accessibilityLabel={t('cabecalho.menu')}
        aria-expanded={aberto === 'menu'}
        onPress={() => alternar('menu')}
        className="h-11 w-11 items-center justify-center"
      >
        <Icone nome="menu" cor={cores.tinta} />
      </Pressable>

      {aberto && (
        <View className="absolute right-0 top-full min-w-[220px] gap-0.5 rounded-bl-xl border border-linha bg-pagina p-2 shadow-lg">
          {aberto === 'idioma' &&
            IDIOMAS.map((idioma) => (
              <Pressable
                key={idioma}
                role="button"
                aria-selected={idioma === i18n.language}
                onPress={() => {
                  abrir(null);
                  void escolherIdioma(idioma);
                }}
                className={itemDoPainel}
              >
                <Text
                  className={`text-[15px] text-tinta ${idioma === i18n.language ? 'font-texto-forte' : 'font-texto'}`}
                >
                  {t(`idiomas.${idioma}`)}
                </Text>
              </Pressable>
            ))}
          {aberto === 'menu' && (
            <>
              <Pressable
                role="link"
                onPress={() => {
                  abrir(null);
                  router.navigate('/livro');
                }}
                className={itemDoPainel}
              >
                <Icone nome="livro" cor={cores.tinta} tamanho={18} />
                <Text className="font-texto text-[15px] text-tinta">{t('menu.livro')}</Text>
              </Pressable>
              {EM_BREVE.map((item) => (
                <View key={item} className={itemDoPainel}>
                  <Icone nome={item} cor={cores.apagado} tamanho={18} />
                  <Text className="font-texto text-[15px] text-apagado">
                    {t(`menu.${item}`)} · {t('comum.emBreve')}
                  </Text>
                </View>
              ))}
            </>
          )}
        </View>
      )}
    </View>
  );
}

type Painel = 'idioma' | 'menu' | null;

/** O que toda tela tem: a borda colorida e, fora da leitura, o cabeçalho. */
export function Moldura({ children, semCabecalho }: { children: ReactNode; semCabecalho?: boolean }) {
  const { t } = useTranslation();
  const margens = useSafeAreaInsets();
  const [aberto, abrir] = useState<Painel>(null);
  return (
    <View
      className="flex-1 bg-pagina pr-[22px]"
      style={{ paddingTop: margens.top, paddingBottom: margens.bottom, paddingLeft: margens.left }}
    >
      <BordaColorida />
      {!semCabecalho && <Cabecalho aberto={aberto} abrir={abrir} />}
      <View className="flex-1 bg-fundo">{children}</View>
      {aberto && (
        <Pressable
          accessibilityLabel={t('cabecalho.fechar')}
          onPress={() => abrir(null)}
          className="absolute inset-0 z-10"
        />
      )}
    </View>
  );
}
