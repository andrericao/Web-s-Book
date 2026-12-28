import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './en.json';
import es from './es.json';
import { type Idioma, IDIOMA_PADRAO, idiomaPreferido, IDIOMAS } from './idiomas';
import ptBR from './pt-BR.json';

const CHAVE = 'websbook.idioma';

export const i18n = createInstance();

void i18n.use(initReactI18next).init({
  resources: { 'pt-BR': { translation: ptBR }, en: { translation: en }, es: { translation: es } },
  lng: idiomaPreferido(getLocales().map((l) => l.languageCode)),
  fallbackLng: IDIOMA_PADRAO,
  supportedLngs: [...IDIOMAS],
  interpolation: { escapeValue: false },
  initAsync: false,
});

if (typeof document !== 'undefined') {
  const avisarNavegador = (idioma: string) => (document.documentElement.lang = idioma);
  avisarNavegador(i18n.language);
  i18n.on('languageChanged', avisarNavegador);
}

export function idiomaAtual(): Idioma {
  return IDIOMAS.find((i) => i === i18n.language) ?? IDIOMA_PADRAO;
}

export async function carregarIdiomaSalvo(): Promise<void> {
  const guardado = await AsyncStorage.getItem(CHAVE);
  const idioma = IDIOMAS.find((i) => i === guardado);
  if (idioma) await i18n.changeLanguage(idioma);
}

export async function escolherIdioma(idioma: Idioma): Promise<void> {
  await i18n.changeLanguage(idioma);
  await AsyncStorage.setItem(CHAVE, idioma);
}
