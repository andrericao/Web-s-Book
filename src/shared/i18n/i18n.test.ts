import AsyncStorage from '@react-native-async-storage/async-storage';

import en from './en.json';
import es from './es.json';
import { carregarIdiomaSalvo, escolherIdioma, i18n, idiomaAtual } from './i18n';
import { idiomaPreferido } from './idiomas';
import ptBR from './pt-BR.json';

function chaves(valor: object, prefixo = ''): string[] {
  return Object.entries(valor).flatMap(([nome, filho]) =>
    typeof filho === 'object' ? chaves(filho, `${prefixo}${nome}.`) : `${prefixo}${nome}`,
  );
}

describe('traduções', () => {
  it.each([
    ['en', en],
    ['es', es],
  ])('%s tem os mesmos textos do português', (_, textos) => {
    expect(chaves(textos).sort()).toEqual(chaves(ptBR).sort());
  });
});

describe('idioma', () => {
  it('usa o primeiro idioma do aparelho que o app conhece', () => {
    expect(idiomaPreferido(['fr', 'es', 'en'])).toBe('es');
    expect(idiomaPreferido(['PT'])).toBe('pt-BR');
  });

  it('cai para o português quando não conhece nenhum', () => {
    expect(idiomaPreferido(['fr', null])).toBe('pt-BR');
  });

  it('guarda a escolha e a recupera ao abrir', async () => {
    await escolherIdioma('es');
    expect(i18n.t('app.credito')).toBe("Basado en Web's Book");
    await i18n.changeLanguage('en');
    await carregarIdiomaSalvo();
    expect(idiomaAtual()).toBe('es');
  });

  it('ignora um idioma guardado que não existe mais', async () => {
    await i18n.changeLanguage('en');
    await AsyncStorage.setItem('websbook.idioma', 'xx');
    await carregarIdiomaSalvo();
    expect(idiomaAtual()).toBe('en');
  });
});
