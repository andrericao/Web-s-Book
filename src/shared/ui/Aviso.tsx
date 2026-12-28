import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Text, View } from 'react-native';

import { useCores } from '@/shared/tema/preferenciaDeTema';

import { Botao } from './Botao';

export function Carregando() {
  const { t } = useTranslation();
  const cores = useCores();
  return (
    <View className="items-center p-8">
      <ActivityIndicator accessibilityLabel={t('comum.carregando')} color={cores.destaque} />
    </View>
  );
}

export function FalhaAoCarregar({ aoTentar }: { aoTentar: () => void }) {
  const { t } = useTranslation();
  return (
    <View role="alert" className="items-center gap-3 p-8">
      <Text className="text-center font-texto text-base text-tinta">{t('comum.falha')}</Text>
      <Botao titulo={t('comum.tentar')} aoTocar={aoTentar} />
    </View>
  );
}
