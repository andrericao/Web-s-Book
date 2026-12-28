import { Inter_400Regular, Inter_600SemiBold } from '@expo-google-fonts/inter';
import {
  Literata_400Regular,
  Literata_400Regular_Italic,
  Literata_600SemiBold,
} from '@expo-google-fonts/literata';
import { useFonts } from 'expo-font';
import { useEffect, useState } from 'react';

import { carregarIdiomaSalvo } from '@/shared/i18n/i18n';

/** Fontes e idioma prontos. Falha ao carregar não impede o uso: valem a fonte do aparelho e o idioma padrão. */
export function usePreparado(): boolean {
  const [fontes, erro] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Literata_400Regular,
    Literata_400Regular_Italic,
    Literata_600SemiBold,
  });
  const [idioma, setIdioma] = useState(false);
  useEffect(() => {
    carregarIdiomaSalvo()
      .catch(() => undefined)
      .finally(() => setIdioma(true));
  }, []);
  return (fontes || erro !== null) && idioma;
}
