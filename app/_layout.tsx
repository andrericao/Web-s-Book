import '../global.css';

import { QueryClientProvider } from '@tanstack/react-query';
import { Slot, SplashScreen } from 'expo-router';
import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { criarAcervo } from '@/composicao';
import { AcervoProvider } from '@/modules/acervo/application/AcervoContext';
import { criarConsultas } from '@/shared/http/consultas';
import { i18n } from '@/shared/i18n/i18n';
import { RaizDoTema } from '@/shared/tema/RaizDoTema';
import { usePreparado } from '@/shared/ui/usePreparado';

void SplashScreen.preventAutoHideAsync();

const consultas = criarConsultas();
const acervo = criarAcervo();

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
          <AcervoProvider value={acervo}>
            <RaizDoTema>
              <Slot />
            </RaizDoTema>
          </AcervoProvider>
        </QueryClientProvider>
      </I18nextProvider>
    </SafeAreaProvider>
  );
}
