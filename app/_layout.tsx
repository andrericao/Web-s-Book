import '../global.css';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Slot, SplashScreen } from 'expo-router';
import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { i18n } from '@/shared/i18n/i18n';
import { RaizDoTema } from '@/shared/tema/RaizDoTema';
import { usePreparado } from '@/shared/ui/usePreparado';

void SplashScreen.preventAutoHideAsync();

const consultas = new QueryClient();

export default function Raiz() {
  const preparado = usePreparado();
  useEffect(() => {
    if (preparado) SplashScreen.hide();
  }, [preparado]);
  if (!preparado) return null;
  return (
    <SafeAreaProvider>
      <I18nextProvider i18n={i18n}>
        <QueryClientProvider client={consultas}>
          <RaizDoTema>
            <Slot />
          </RaizDoTema>
        </QueryClientProvider>
      </I18nextProvider>
    </SafeAreaProvider>
  );
}
