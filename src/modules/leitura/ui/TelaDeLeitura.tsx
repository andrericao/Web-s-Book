import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import { useExperiencia } from '@/modules/acervo/application/consultasDoAcervo';
import { ErroDaApi } from '@/shared/http/ErroDaApi';
import { Carregando, FalhaAoCarregar } from '@/shared/ui/Aviso';
import { Botao } from '@/shared/ui/Botao';
import { Moldura } from '@/shared/ui/Moldura';

import { Leitor } from './Leitor';

export function TelaDeLeitura({ id, posicao }: { id: string; posicao?: number }) {
  const { t } = useTranslation();
  const router = useRouter();
  const { data, error, isPending, refetch } = useExperiencia(id);
  if (data) {
    return (
      <Moldura semCabecalho>
        <Leitor key={`${data.revisaoId}-${posicao ?? 0}`} experiencia={data} posicaoInicial={posicao} />
      </Moldura>
    );
  }
  // Id malformado também não existe para quem lê.
  const naoExiste =
    error instanceof ErroDaApi && (error.code === 'NAO_ENCONTRADO' || error.code === 'REQUISICAO_INVALIDA');
  return (
    <Moldura>
      {isPending && <Carregando />}
      {error && !naoExiste && <FalhaAoCarregar aoTentar={() => void refetch()} />}
      {naoExiste && (
        <View role="alert" className="items-center gap-3 p-8">
          <Text className="text-center font-texto text-base text-tinta">{t('leitura.naoEncontrada')}</Text>
          <Botao titulo={t('entrada.irParaOLivro')} aoTocar={() => router.navigate('/livro')} />
        </View>
      )}
    </Moldura>
  );
}
