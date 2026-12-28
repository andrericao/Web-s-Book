import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import { useAparencia, usePreferenciaDeTema } from '@/shared/tema/preferenciaDeTema';
import { APARENCIAS } from '@/shared/tema/tokens';
import { Botao } from '@/shared/ui/Botao';

import { useMarcadores } from '../application/marcadores';
import { type Fonte, FONTES, usePreferenciasDeLeitura } from '../application/preferenciasDeLeitura';
import type { Marcador } from '../domain/marcador';

export function PainelDeSalvos({ abrir }: { abrir: (marcador: Marcador) => void }) {
  const { t } = useTranslation();
  const marcadores = useMarcadores((s) => s.marcadores);
  return (
    <View className="gap-2 p-3">
      <Text className="font-texto-forte text-[15px] text-tinta">{t('leitura.paginasMarcadas')}</Text>
      {!marcadores.length && (
        <Text className="font-texto text-[15px] text-apagado">{t('leitura.nenhumaMarcada')}</Text>
      )}
      {marcadores.map((m) => (
        <Botao
          key={`${m.revisaoId}-${m.posicao}`}
          titulo={`${m.titulo} · ${t(`temas.${m.tema}`)}`}
          aoTocar={() => abrir(m)}
        />
      ))}
    </View>
  );
}

export function PainelDeAjustes() {
  const { t } = useTranslation();
  const aparencia = useAparencia();
  const escolherTema = usePreferenciaDeTema((s) => s.escolher);
  const p = usePreferenciasDeLeitura();
  return (
    <View className="gap-2 p-3">
      <View role="group" aria-label={t('leitura.fonte')} className="flex-row flex-wrap gap-2">
        {(Object.keys(FONTES) as Fonte[]).map((fonte) => (
          <Botao
            key={fonte}
            titulo={t(`fontes.${fonte}`)}
            ligado={p.fonte === fonte}
            estiloDoTexto={{ fontFamily: FONTES[fonte] }}
            aoTocar={() => p.escolherFonte(fonte)}
          />
        ))}
      </View>
      <View className="flex-row flex-wrap gap-2">
        <Botao titulo="A−" rotulo={t('leitura.diminuir')} aoTocar={p.diminuir} />
        <Botao titulo="A+" rotulo={t('leitura.aumentar')} aoTocar={p.aumentar} />
        <Botao
          titulo={t(p.folgada ? 'leitura.linhasFolgadas' : 'leitura.linhasJuntas')}
          aoTocar={p.alternarEspaco}
        />
      </View>
      <View role="group" aria-label={t('leitura.tema')} className="flex-row flex-wrap gap-2">
        {APARENCIAS.map((a) => (
          <Botao
            key={a}
            titulo={t(`aparencias.${a}`)}
            ligado={a === aparencia}
            aoTocar={() => escolherTema(a)}
          />
        ))}
      </View>
    </View>
  );
}
