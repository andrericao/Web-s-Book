import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

export default function Inicio() {
  const { t } = useTranslation();
  return (
    <View className="flex-1 items-center justify-center gap-3 p-6">
      <Text role="heading" className="font-livro-forte text-4xl text-tinta">
        Web&apos;s Book
      </Text>
      <Text className="text-center font-texto text-lg text-apagado">{t('app.lema')}</Text>
      <Text className="font-texto text-xs text-apagado">{t('app.credito')}</Text>
    </View>
  );
}
