import { useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, Platform, Pressable, ScrollView, Text, View } from 'react-native';

import { useCores } from '@/shared/tema/preferenciaDeTema';
import { type Tema, useCoresDosTemas } from '@/shared/tema/temas';
import { AbasDeTema } from '@/shared/ui/AbasDeTema';
import { MarcaDagua } from '@/shared/ui/Desenho';
import { Icone, type NomeDoIcone } from '@/shared/ui/Icone';
import { Orelha } from '@/shared/ui/Orelha';

import { useMarcadores } from '../application/marcadores';
import { useEstiloDoTexto } from '../application/preferenciasDeLeitura';
import { useNarracao } from '../application/useNarracao';
import { type Marcador, marcadoresNaPagina } from '../domain/marcador';
import { paginaDaPosicao, paginar, porcentagemLida } from '../domain/paginacao';
import { dividirEmBlocos, type TextoDaExperiencia } from '../domain/texto';
import { BarraDePaginas } from './BarraDePaginas';
import { type AlturasMedidas, Medidor } from './Medidor';
import { PainelDeAjustes, PainelDeSalvos } from './Paineis';
import { ESPACO_ENTRE_PARAGRAFOS, Paragrafo, TituloDaHistoria } from './TextoDaPagina';
import { useAnimacaoDeVirada, useArrasto } from './useVirada';

/** O que a leitura precisa saber de uma experiência do acervo. */
export interface ExperienciaParaLer extends TextoDaExperiencia {
  id: string;
  revisaoId: string;
  tema: Tema;
  titulo: string;
  idioma?: string;
}

interface Props {
  experiencia: ExperienciaParaLer;
  posicaoInicial?: number;
}

const ALTURA_DO_CABECALHO_CORRIDO = 48;
const ALTURA_DO_ROTULO = 36;

interface PropsDaAcao {
  icone: NomeDoIcone;
  texto: string;
  aoTocar: () => void;
  ligada?: boolean;
}

function Acao({ icone, texto, aoTocar, ligada }: PropsDaAcao) {
  const cores = useCores();
  const cor = ligada ? cores.destaque : cores.tinta;
  return (
    <Pressable
      role="button"
      aria-selected={ligada}
      onPress={aoTocar}
      className="min-h-[52px] min-w-[48px] items-center justify-center gap-0.5 px-1"
    >
      <Icone nome={icone} cor={cor} />
      <Text className="font-texto text-[11px]" style={{ color: cor }}>
        {texto}
      </Text>
    </Pressable>
  );
}

function Seta({ rotulo, sinal, aoTocar }: { rotulo: string; sinal: string; aoTocar: () => void }) {
  return (
    <Pressable
      role="button"
      accessibilityLabel={rotulo}
      onPress={aoTocar}
      className="h-11 w-11 items-center justify-center rounded-full border border-linha bg-pagina"
    >
      <Text className="font-texto text-[22px] leading-7 text-tinta">{sinal}</Text>
    </Pressable>
  );
}

export function Leitor({ experiencia, posicaoInicial = 0 }: Props) {
  const { t } = useTranslation();
  const router = useRouter();
  const { tema, titulo, revisaoId, idioma } = experiencia;
  const corDoTema = useCoresDosTemas()[tema];
  const nomeDoTema = t(`temas.${tema}`);
  const estilo = useEstiloDoTexto();

  const [area, setArea] = useState({ altura: 0, largura: 0 });
  const chaveDaMedida = [estilo.fontFamily, estilo.fontSize, estilo.lineHeight, area.largura].join('|');
  const [medida, setMedida] = useState<{ chave: string; alturas: AlturasMedidas } | null>(null);
  const [posicao, setPosicao] = useState(posicaoInicial);
  const [virou, setVirou] = useState(false);
  const [menus, setMenus] = useState(false);
  const [painel, setPainel] = useState<'salvos' | 'ajustes' | null>(null);

  const blocos = useMemo(() => dividirEmBlocos(experiencia), [experiencia]);
  const paginas = useMemo(() => {
    if (!medida || medida.chave !== chaveDaMedida || !area.altura) return [];
    return paginar(blocos, {
      alturas: medida.alturas.blocos,
      alturaDaLinha: estilo.lineHeight,
      espacoEntreBlocos: ESPACO_ENTRE_PARAGRAFOS,
      alturaDaPrimeira: area.altura - medida.alturas.titulo,
      alturaDasDemais: area.altura - ALTURA_DO_CABECALHO_CORRIDO,
      alturaDoRotulo: ALTURA_DO_ROTULO,
    });
  }, [area.altura, blocos, chaveDaMedida, estilo.lineHeight, medida]);

  const pagina = paginaDaPosicao(paginas, posicao);
  const atual = paginas[pagina];
  const intervalo = { inicio: atual?.inicio ?? 0, fim: paginas[pagina + 1]?.inicio ?? Infinity };

  const mostrar = useCallback(
    (outra: number) => {
      const destino = paginas[Math.min(paginas.length - 1, Math.max(0, outra))];
      if (!destino) return;
      setPosicao(destino.inicio);
      setVirou(true);
    },
    [paginas],
  );
  const { estado: narracao, ouvir, parar } = useNarracao(paginas, idioma ?? 'pt-BR', mostrar);
  const irPara = useCallback(
    (outra: number) => {
      if (narracao === 'lendo') parar();
      mostrar(outra);
    },
    [mostrar, narracao, parar],
  );
  const virar = useCallback((passo: 1 | -1) => irPara(pagina + passo), [irPara, pagina]);

  const { marcadores, alternar } = useMarcadores();
  const marcada = marcadoresNaPagina(marcadores, revisaoId, intervalo).length > 0;
  const alternarMarca = () =>
    alternar(
      { experienciaId: experiencia.id, revisaoId, posicao: intervalo.inicio, titulo, tema },
      intervalo,
    );

  const { gestos, foiToque } = useArrasto(virar);
  const virada = useAnimacaoDeVirada(pagina);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') virar(1);
      if (e.key === 'ArrowLeft') virar(-1);
    };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [virar]);

  const abrirSumario = (outro: Tema) => router.push({ pathname: '/livro/[tema]', params: { tema: outro } });
  const voltar = () => (router.canGoBack() ? router.back() : abrirSumario(tema));
  const alternarMenus = () => {
    if (!foiToque()) return;
    setMenus(!menus);
    setPainel(null);
  };
  const alternarPainel = (outro: 'salvos' | 'ajustes') => setPainel(painel === outro ? null : outro);
  const abrirMarcador = (m: Marcador) => {
    setPainel(null);
    if (m.revisaoId === revisaoId) irPara(paginaDaPosicao(paginas, m.posicao));
    else router.push({ pathname: '/ler/[id]', params: { id: m.experienciaId, posicao: String(m.posicao) } });
  };

  return (
    <View className="w-full max-w-[640px] flex-1 self-center overflow-hidden bg-pagina">
      <View className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%]">
        <MarcaDagua tema={tema} />
      </View>

      <View className="flex-1" {...gestos}>
        {/* accessible={false}: o texto continua legível para quem usa leitor de tela. */}
        <Pressable
          testID="pagina"
          accessible={false}
          focusable={false}
          onPress={alternarMenus}
          className="flex-1 pb-[72px] pl-8 pr-[52px] pt-[76px]"
        >
          <View
            testID="area-do-texto"
            className="flex-1"
            onLayout={({ nativeEvent: { layout } }) =>
              setArea({ altura: layout.height, largura: layout.width })
            }
          >
            {area.largura > 0 && (
              <Medidor
                key={chaveDaMedida}
                blocos={blocos}
                titulo={titulo}
                tema={nomeDoTema}
                estilo={estilo}
                idioma={idioma}
                aoMedir={(alturas) => setMedida({ chave: chaveDaMedida, alturas })}
              />
            )}
            {atual && (
              <Animated.View className="flex-1" style={virada}>
                {pagina === 0 ? (
                  <TituloDaHistoria
                    titulo={titulo}
                    tema={nomeDoTema}
                    estilo={estilo}
                    corDoTema={corDoTema}
                    aoTocarNoTema={() => abrirSumario(tema)}
                  />
                ) : (
                  <View className="mb-6 h-6 flex-row items-center justify-between gap-4 border-b border-linha">
                    <Text
                      role="link"
                      onPress={() => abrirSumario(tema)}
                      className="font-texto-forte text-xs uppercase tracking-widest"
                      style={{ color: corDoTema }}
                    >
                      {nomeDoTema}
                    </Text>
                    <Text numberOfLines={1} className="shrink font-texto text-xs text-apagado">
                      {titulo}
                    </Text>
                  </View>
                )}
                <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                  {atual.blocos.map((bloco) => {
                    const abreSecao =
                      bloco.secao !== 'historia' &&
                      blocos.find((b) => b.secao === bloco.secao)?.inicio === bloco.inicio;
                    return (
                      <View key={bloco.inicio} style={{ marginBottom: ESPACO_ENTRE_PARAGRAFOS }}>
                        {abreSecao && (
                          <Text
                            role="heading"
                            className="mb-4 font-texto-forte text-[13px] leading-5 text-apagado"
                          >
                            {t(`leitura.secoes.${bloco.secao}`)}
                          </Text>
                        )}
                        <Paragrafo texto={bloco.texto} estilo={estilo} idioma={idioma} />
                      </View>
                    );
                  })}
                </ScrollView>
              </Animated.View>
            )}
          </View>
          {atual && (
            <View className="h-11 flex-row items-center justify-center gap-[18px]">
              {virou ? (
                <View className="flex-1 flex-row justify-between">
                  <Text className="font-texto text-xs text-apagado">
                    {t('leitura.paginaDe', { pagina: pagina + 1, total: paginas.length })}
                  </Text>
                  <Text className="font-texto text-xs text-apagado">
                    {porcentagemLida(pagina, paginas.length)}%
                  </Text>
                </View>
              ) : (
                <>
                  <Seta sinal="‹" rotulo={t('leitura.voltarPagina')} aoTocar={() => virar(-1)} />
                  <Text className="font-texto text-sm text-apagado">
                    {pagina + 1} / {paginas.length}
                  </Text>
                  <Seta sinal="›" rotulo={t('leitura.avancarPagina')} aoTocar={() => virar(1)} />
                </>
              )}
            </View>
          )}
        </Pressable>

        <Pressable
          role="button"
          accessibilityLabel={t('leitura.paginaAnterior')}
          onPress={() => virar(-1)}
          className="absolute bottom-10 left-0 top-16 w-7"
        />
        <Pressable
          role="button"
          accessibilityLabel={t('leitura.proximaPagina')}
          onPress={() => virar(1)}
          className="absolute bottom-10 right-0 top-16 w-7"
        />
      </View>

      {marcada && <Orelha tema={tema} tamanho={48} />}
      <Pressable
        role="button"
        accessibilityLabel={t(marcada ? 'leitura.desmarcarPagina' : 'leitura.marcarPagina')}
        aria-selected={marcada}
        onPress={alternarMarca}
        className="absolute right-0 top-0 h-14 w-14"
      />
      {/* Sem marca visual: dá acesso aos menus a quem usa leitor de tela ou teclado. */}
      <Pressable
        role="button"
        accessibilityLabel={t(menus ? 'leitura.esconderMenus' : 'leitura.mostrarMenus')}
        aria-expanded={menus}
        onPress={() => {
          setMenus(!menus);
          setPainel(null);
        }}
        className="absolute left-0 top-0 h-14 w-14"
      />

      {narracao === 'indisponivel' && (
        <Text
          role="alert"
          className="absolute inset-x-4 bottom-20 bg-suave p-3 text-center font-texto text-tinta"
        >
          {t('leitura.semVoz')}
        </Text>
      )}

      {menus && (
        <>
          <View className="absolute inset-x-0 top-0 z-10 max-h-[60%] border-b border-linha bg-pagina px-1 py-2 shadow-md">
            <View className="flex-row flex-wrap items-center">
              <Acao icone="voltar" texto={t('comum.voltar')} aoTocar={voltar} />
              <Acao icone="sumario" texto={t('leitura.sumario')} aoTocar={() => abrirSumario(tema)} />
              <View className="flex-1" />
              <Acao
                icone="ouvir"
                texto={t(narracao === 'lendo' ? 'leitura.parar' : 'leitura.ouvir')}
                ligada={narracao === 'lendo'}
                aoTocar={() => (narracao === 'lendo' ? parar() : ouvir(pagina))}
              />
              <Acao
                icone="salvos"
                texto={`${t('leitura.salvos')} (${marcadores.length})`}
                ligada={painel === 'salvos'}
                aoTocar={() => alternarPainel('salvos')}
              />
              <Acao
                icone="marcar"
                texto={t(marcada ? 'leitura.marcada' : 'leitura.marcar')}
                ligada={marcada}
                aoTocar={alternarMarca}
              />
              <Acao
                icone="letra"
                texto="Aa"
                ligada={painel === 'ajustes'}
                aoTocar={() => alternarPainel('ajustes')}
              />
            </View>
            {painel && (
              <ScrollView className="shrink border-t border-linha">
                {painel === 'salvos' ? <PainelDeSalvos abrir={abrirMarcador} /> : <PainelDeAjustes />}
              </ScrollView>
            )}
          </View>
          <ScrollView
            className="absolute bottom-[72px] right-0 top-[76px]"
            showsVerticalScrollIndicator={false}
          >
            <AbasDeTema atual={tema} aoEscolher={abrirSumario} />
          </ScrollView>
          <View className="absolute inset-x-0 bottom-0 z-10 border-t border-linha bg-fundo px-4 py-2">
            <BarraDePaginas pagina={pagina} total={paginas.length} irPara={irPara} />
          </View>
        </>
      )}
    </View>
  );
}
