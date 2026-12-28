import { act, renderRouter, screen } from 'expo-router/testing-library';

import { i18n } from '@/shared/i18n/i18n';
import { usePreferenciaDeTema } from '@/shared/tema/preferenciaDeTema';

describe('aplicativo', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('pt-BR');
  });

  it('abre com o nome e o lema', async () => {
    renderRouter('./app');
    expect(await screen.findByText("Web's Book")).toBeOnTheScreen();
    expect(screen.getByText('Mentoria online com quem já passou por isso.')).toBeOnTheScreen();
  });

  it('continua de pé ao trocar o tema', async () => {
    renderRouter('./app');
    await screen.findByText("Web's Book");
    act(() => usePreferenciaDeTema.getState().escolher('escuro'));
    expect(screen.getByText("Web's Book")).toBeOnTheScreen();
  });
});
