import { useRouter } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { type Tema, useCoresDosTemas } from '@/shared/tema/temas';
import { Carregando, FalhaAoCarregar } from '@/shared/ui/Aviso';
import { Botao } from '@/shared/ui/Botao';
import { Desenho } from '@/shared/ui/Desenho';
import { Icone } from '@/shared/ui/Icone';
import { Moldura } from '@/shared/ui/Moldura';
import { Orelha } from '@/shared/ui/Orelha';

import { useExperiencias, usePartes } from '../application/consultasDoAcervo';

/** A pergunta sobre a perda leva só a onde buscar ajuda (RN06): a mentoria ainda não existe. */
const PERGUNTAS = [
  { id: 'sociedade', tema: 'carreira', temSumario: true },
  { id: 'salario', tema: 'dinheiro', temSumario: true },
  { id: 'despedida', tema: 'saude-emocional', temSumario: false },
] as const;

const PASSOS = ['reconhece', 'entende', 'pergunta'] as const;
const HISTORIAS_POR_TEMA = 3;

function Titulo({ children, centralizado }: { children: string; centralizado?: boolean }) {
  return (
    <Text
      role="heading"
      aria-level={2}
      className={`font-livro-forte text-2xl text-tinta ${centralizado ? 'text-center' : ''}`}
    >
      {children}
    </Text>
  );
}

function Cartao({ children }: { children: ReactNode }) {
  return <View className="rounded-xl border border-linha bg-pagina p-4">{children}</View>;
}

function useAbrirSumario() {
  const router = useRouter();
  return (tema: Tema) => router.push({ pathname: '/livro/[tema]', params: { tema } });
}

function Pergunta({ id, tema, temSumario }: (typeof PERGUNTAS)[number]) {
  const { t } = useTranslation();
  const abrirSumario = useAbrirSumario();
  const [aberta, setAberta] = useState(false);
  return (
    <Cartao>
      <Orelha tema={tema} tamanho={24} />
      <Pressable
        role="button"
        aria-expanded={aberta}
        onPress={() => setAberta(!aberta)}
        className="gap-1 pr-4"
      >
        <Text className="font-livro text-[21px] leading-[30px] text-tinta">
          {t(`perguntas.${id}.pergunta`)}
        </Text>
        <Text className="font-texto text-[13px] text-apagado">{t(`temas.${tema}`)}</Text>
      </Pressable>
      {aberta && (
        <View className="mt-3 items-start gap-3 border-t border-linha pt-3">
          <Text className="font-livro-italico text-[19px] text-tinta">“{t(`perguntas.${id}.frase`)}”</Text>
          <Text className="font-texto text-[15px] text-apagado">{t(`perguntas.${id}.ajuda`)}</Text>
          {temSumario && (
            <Botao ligado titulo={t(`perguntas.${id}.acao`)} aoTocar={() => abrirSumario(tema)} />
          )}
        </View>
      )}
    </Cartao>
  );
}

function Quadro({ tema }: { tema: Tema }) {
  return (
    <View className="w-full overflow-hidden rounded-xl bg-suave" style={{ aspectRatio: 320 / 170 }}>
      <Desenho tema={tema} />
      <Orelha tema={tema} />
    </View>
  );
}

function SecaoDoTema({ tema }: { tema: Tema }) {
  const { t } = useTranslation();
  const router = useRouter();
  const abrirSumario = useAbrirSumario();
  const corDoTema = useCoresDosTemas()[tema];
  const { data, isPending, isError, refetch } = useExperiencias({ tema, size: HISTORIAS_POR_TEMA });
  return (
    <View className="shrink-0 grow basis-[280px] gap-2.5">
      <Pressable
        role="link"
        accessibilityLabel={t('livro.sumarioDe', { tema: t(`temas.${tema}`) })}
        onPress={() => abrirSumario(tema)}
        className="min-h-11 flex-row items-center gap-2"
      >
        <Icone nome={{ tema }} cor={corDoTema} />
        <Text className="font-livro-forte text-[21px] text-tinta">{t(`temas.${tema}`)}</Text>
        <View className="h-1 flex-1 rounded bg-linha" />
      </Pressable>
      <Quadro tema={tema} />
      {isPending && <Carregando />}
      {isError && <FalhaAoCarregar aoTentar={() => void refetch()} />}
      {data?.itens.map((e, i) => (
        <Pressable
          key={e.id}
          role="link"
          onPress={() => router.push({ pathname: '/ler/[id]', params: { id: e.id } })}
          className={`min-h-11 justify-center ${i ? 'border-l-[3px] pl-3' : ''}`}
          style={i ? { borderColor: corDoTema } : undefined}
        >
          <Text className={i ? 'font-texto text-[15px] text-tinta' : 'font-livro-forte text-xl text-tinta'}>
            {e.titulo}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

function ProximoCapitulo({ tema }: { tema: Tema }) {
  const { t } = useTranslation();
  const abrirSumario = useAbrirSumario();
  const corDoTema = useCoresDosTemas()[tema];
  return (
    <Pressable
      role="link"
      accessibilityLabel={`${t(`temas.${tema}`)}, ${t('comum.emBreve')}`}
      onPress={() => abrirSumario(tema)}
      className="shrink-0 grow basis-[140px] gap-1.5"
    >
      <Quadro tema={tema} />
      <View className="flex-row items-center gap-2">
        <Icone nome={{ tema }} cor={corDoTema} />
        <View className="shrink">
          <Text className="font-texto-forte text-[15px] text-tinta">{t(`temas.${tema}`)}</Text>
          <Text className="font-texto text-[13px] text-apagado">{t('comum.emBreve')}</Text>
        </View>
      </View>
    </Pressable>
  );
}

function Temas() {
  const { t } = useTranslation();
  const { data, isPending, isError, refetch } = usePartes();
  if (isPending) return <Carregando />;
  if (isError) return <FalhaAoCarregar aoTentar={() => void refetch()} />;
  const emBreve = data.filter((p) => !p.disponivel);
  return (
    <>
      <View className="flex-row flex-wrap gap-x-6 gap-y-9">
        {data
          .filter((p) => p.disponivel)
          .map((p) => (
            <SecaoDoTema key={p.tema} tema={p.tema} />
          ))}
      </View>
      {emBreve.length > 0 && (
        <View className="gap-3.5">
          <Titulo>{t('entrada.proximos')}</Titulo>
          <View className="flex-row flex-wrap gap-4">
            {emBreve.map((p) => (
              <ProximoCapitulo key={p.tema} tema={p.tema} />
            ))}
          </View>
        </View>
      )}
    </>
  );
}

export function TelaDeEntrada() {
  const { t } = useTranslation();
  const router = useRouter();
  return (
    <Moldura>
      <ScrollView contentContainerClassName="items-center px-4 pb-12 pt-6">
        <View className="w-full max-w-[760px] gap-[52px]">
          <View className="items-center gap-4 pt-4">
            <Text role="heading" className="text-center font-livro-forte text-4xl leading-[44px] text-tinta">
              {t('entrada.convite')}
            </Text>
            <Text className="max-w-[520px] text-center font-texto text-lg text-apagado">
              {t('entrada.promessa')}
            </Text>
            <Botao grande titulo={t('entrada.irParaOLivro')} aoTocar={() => router.push('/livro')} />
            <Text className="font-texto text-[13px] text-apagado">{t('entrada.gratis')}</Text>
          </View>

          <View className="gap-3">
            <Titulo>{t('entrada.qualConversa')}</Titulo>
            {PERGUNTAS.map((p) => (
              <Pergunta key={p.id} {...p} />
            ))}
          </View>

          <Temas />

          <View className="gap-3.5">
            <Titulo>{t('entrada.comoFunciona')}</Titulo>
            <View className="flex-row flex-wrap gap-3.5">
              {PASSOS.map((passo, i) => (
                <View key={passo} className="shrink-0 grow basis-[200px]">
                  <Cartao>
                    <Text className="font-texto-forte text-[15px] text-tinta">
                      {i + 1}. {t(`passos.${passo}.titulo`)}
                    </Text>
                    <Text className="font-texto text-[15px] text-apagado">{t(`passos.${passo}.texto`)}</Text>
                  </Cartao>
                </View>
              ))}
            </View>
          </View>

          <Text className="text-center font-livro-italico text-[26px] leading-[38px] text-tinta">
            {t('entrada.caminhao')}
          </Text>

          <View className="items-center gap-3 border-t border-linha pt-8">
            <Titulo centralizado>{t('entrada.suaHistoria')}</Titulo>
            <Text className="text-center font-texto text-[15px] text-apagado">
              {t('entrada.contarEmBreve')}
            </Text>
          </View>

          <Text className="border-t border-linha pt-4 text-center font-texto text-[13px] text-apagado">
            {t('entrada.rodape')} · {t('app.credito')}
          </Text>
        </View>
      </ScrollView>
    </Moldura>
  );
}
