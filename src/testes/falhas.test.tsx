import { act, fireEvent, renderRouter, screen } from 'expo-router/testing-library';

import type { AcervoRepository } from '@/modules/acervo/domain/acervo';
import { criarAcervoSimulado } from '@/modules/acervo/infrastructure/acervoSimulado';
import { ErroDaApi } from '@/shared/http/ErroDaApi';
import { i18n } from '@/shared/i18n/i18n';

const mockAcervo: { falhando: boolean } = { falhando: true };

jest.mock('@/composicao', () => ({
  criarAcervo: (): AcervoRepository => {
    const simulado = criarAcervoSimulado();
    const talvez =
      <A extends unknown[], R>(f: (...a: A) => Promise<R>) =>
      async (...a: A) => {
        if (mockAcervo.falhando) throw new ErroDaApi('REQUISICAO_RECUSADA', 418);
        return f(...a);
      };
    return {
      partes: talvez(simulado.partes),
      capitulos: talvez(simulado.capitulos),
      experiencias: talvez(simulado.experiencias),
      experiencia: talvez(simulado.experiencia),
    };
  },
}));

describe('quando a API falha', () => {
  beforeEach(async () => {
    mockAcervo.falhando = true;
    await i18n.changeLanguage('pt-BR');
  });

  it.each([
    ['/', 'Exemplo: A dívida que eu escondia'],
    ['/livro/dinheiro', 'Dívidas'],
  ])('%s avisa e deixa tentar de novo', async (initialUrl, texto) => {
    renderRouter('./app', { initialUrl });
    const tentar = await screen.findByText('Tentar de novo');
    mockAcervo.falhando = false;
    act(() => void fireEvent.press(tentar));
    expect(await screen.findByText(texto)).toBeOnTheScreen();
  });

  it('a leitura avisa e deixa tentar de novo', async () => {
    renderRouter('./app', { initialUrl: '/ler/e0000000-0000-4000-8000-000000000001' });
    const tentar = await screen.findByText('Tentar de novo');
    mockAcervo.falhando = false;
    act(() => void fireEvent.press(tentar));
    expect(await screen.findByTestId('area-do-texto')).toBeOnTheScreen();
  });
});
