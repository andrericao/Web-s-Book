import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { type Tema, useCoresDosTemas } from '@/shared/tema/temas';
import { AbasDeTema } from '@/shared/ui/AbasDeTema';
import { Carregando, FalhaAoCarregar } from '@/shared/ui/Aviso';
import { MarcaDagua } from '@/shared/ui/Desenho';
import { Moldura } from '@/shared/ui/Moldura';

import { useCapitulos, useExperiencias } from '../application/consultasDoAcervo';
import type { Capitulo } from '../domain/acervo';

const MAXIMO_DE_HISTORIAS = 50;

function HistoriasDoAssunto({ capituloId }: { capituloId: string }) {
  const router = useRouter();
  const { data, isPending, isError, refetch } = useExperiencias({ capituloId, size: MAXIMO_DE_HISTORIAS });
  if (isPending) return <Carregando />;
  if (isError) return <FalhaAoCarregar aoTentar={() => void refetch()} />;
  return data.itens.map((e) => (
    <Pressable
      key={e.id}
      role="link"
      onPress={() => router.push({ pathname: '/ler/[id]', params: { id: e.id } })}
      className="min-h-11 justify-center py-2 pl-4"
    >
      <Text className="font-texto text-base text-tinta">{e.titulo}</Text>
    </Pressable>
  ));
}

function Assunto({ capitulo }: { capitulo: Capitulo }) {
  const { t } = useTranslation();
  const [aberto, setAberto] = useState(false);
  const vazio = capitulo.totalExperiencias === 0;
  return (
    <View className="border-b border-linha">
      <Pressable
        role="button"
        disabled={vazio}
        aria-expanded={aberto}
        onPress={() => setAberto(!aberto)}
        className="min-h-11 justify-center gap-1 py-3"
      >
        <Text className="font-livro text-[19px] leading-[26px] text-tinta">{capitulo.titulo}</Text>
        {capitulo.totalExperiencias !== undefined && (
          <Text className="font-texto text-xs text-apagado">
            {vazio ? t('livro.semHistorias') : t('livro.historias', { count: capitulo.totalExperiencias })}
          </Text>
        )}
      </Pressable>
      {aberto && <HistoriasDoAssunto capituloId={capitulo.id} />}
    </View>
  );
}

function Assuntos({ tema }: { tema: Tema }) {
  const { t } = useTranslation();
  const { data, isPending, isError, refetch } = useCapitulos(tema);
  if (isPending) return <Carregando />;
  if (isError) return <FalhaAoCarregar aoTentar={() => void refetch()} />;
  if (!data.length) {
    return (
      <View className="gap-1 py-3">
        <Text className="font-livro text-[19px] text-tinta">{t('comum.emBreve')}</Text>
        <Text className="font-texto text-xs text-apagado">{t('livro.semHistorias')}</Text>
      </View>
    );
  }
  return data.map((capitulo) => <Assunto key={capitulo.id} capitulo={capitulo} />);
}

export function TelaDoSumario({ tema }: { tema: Tema }) {
  const { t } = useTranslation();
  const router = useRouter();
  const corDoTema = useCoresDosTemas()[tema];
  return (
    <Moldura>
      <View className="flex-1 flex-row bg-pagina">
        <View className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]">
          <MarcaDagua tema={tema} />
        </View>
        <ScrollView className="flex-1" contentContainerClassName="gap-3 pb-6 pl-5 pr-4 pt-4">
          <Pressable
            role="link"
            onPress={() => router.navigate('/livro')}
            className="h-11 justify-center self-start"
          >
            <Text className="font-texto text-[15px] text-tinta">← {t('comum.voltar')}</Text>
          </Pressable>
          <Text
            role="heading"
            className="border-b-4 pb-2 font-livro-forte text-3xl text-tinta"
            style={{ borderColor: corDoTema }}
          >
            {t(`temas.${tema}`)}
          </Text>
          <View>
            <Assuntos key={tema} tema={tema} />
          </View>
        </ScrollView>
        <ScrollView className="grow-0" contentContainerClassName="py-4" showsVerticalScrollIndicator={false}>
          <AbasDeTema
            atual={tema}
            aoEscolher={(outro) => router.navigate({ pathname: '/livro/[tema]', params: { tema: outro } })}
          />
        </ScrollView>
      </View>
    </Moldura>
  );
}
