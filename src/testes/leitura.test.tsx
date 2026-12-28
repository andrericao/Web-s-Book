import { act, fireEvent, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import * as Speech from 'expo-speech';

import { useMarcadores } from '@/modules/leitura/application/marcadores';
import { usePreferenciasDeLeitura } from '@/modules/leitura/application/preferenciasDeLeitura';
import { i18n } from '@/shared/i18n/i18n';
import { usePreferenciaDeTema } from '@/shared/tema/preferenciaDeTema';

import { abrirLeitura } from './apoio';

jest.mock('expo-speech', () => ({ speak: jest.fn(), stop: jest.fn(async () => undefined) }));

const DIVIDA = '/ler/e0000000-0000-4000-8000-000000000001';
const falar = jest.mocked(Speech.speak);
const pagina = () => screen.getByTestId('pagina');

describe('página de leitura', () => {
  beforeEach(async () => {
    falar.mockReset();
    await i18n.changeLanguage('pt-BR');
    act(() => {
      useMarcadores.setState({ marcadores: [] });
      usePreferenciaDeTema.setState({ escolhida: null });
      usePreferenciasDeLeitura.setState({ fonte: 'livro', tamanho: 18, folgada: true });
    });
  });

  it('abre limpa, na primeira página, com as setas', async () => {
    await abrirLeitura(DIVIDA);
    expect(screen.getByText('Exemplo: A dívida que eu escondia')).toBeOnTheScreen();
    expect(screen.getByText('1 / 3')).toBeOnTheScreen();
    expect(screen.queryByText('Sumário')).toBeNull();
  });

  it('depois de virar, ficam o número e a porcentagem', async () => {
    await abrirLeitura(DIVIDA);
    fireEvent.press(screen.getByLabelText('Avançar uma página'));
    expect(screen.getByText('Página 2 de 3')).toBeOnTheScreen();
    expect(screen.getByText('67%')).toBeOnTheScreen();
    expect(screen.getByText('O que isso ensinou')).toBeOnTheScreen();
    fireEvent.press(screen.getByLabelText('Próxima página'));
    fireEvent.press(screen.getByLabelText('Próxima página'));
    expect(screen.getByText('Página 3 de 3')).toBeOnTheScreen();
    fireEvent.press(screen.getByLabelText('Página anterior'));
    expect(screen.getByText('Página 2 de 3')).toBeOnTheScreen();
  });

  it('tocar mostra e esconde os menus', async () => {
    await abrirLeitura(DIVIDA);
    fireEvent.press(pagina());
    expect(screen.getByText('Sumário')).toBeOnTheScreen();
    expect(screen.getByLabelText('Sumário de Família')).toBeOnTheScreen();
    fireEvent.press(pagina());
    expect(screen.queryByText('Sumário')).toBeNull();
    fireEvent.press(screen.getByLabelText('Mostrar menus'));
    fireEvent.press(screen.getByText('Sumário'));
    expect(screen).toHavePathname('/livro/dinheiro');
  });

  it('a barra leva à página tocada', async () => {
    await abrirLeitura(DIVIDA);
    fireEvent.press(pagina());
    const barra = screen.getByTestId('barra-de-paginas');
    fireEvent(barra, 'layout', { nativeEvent: { layout: { width: 200, height: 44 } } });
    fireEvent(barra, 'responderGrant', { nativeEvent: { locationX: 198 } });
    expect(screen.getByText('Página 3 de 3')).toBeOnTheScreen();
    fireEvent(barra, 'accessibilityAction', { nativeEvent: { actionName: 'decrement' } });
    expect(screen.getByText('Página 2 de 3')).toBeOnTheScreen();
  });

  it('marca a página, mostra nos salvos e volta a ela', async () => {
    await abrirLeitura(DIVIDA);
    fireEvent.press(screen.getByLabelText('Próxima página'));
    fireEvent.press(screen.getByLabelText('Marcar página'));
    fireEvent.press(screen.getByLabelText('Página anterior'));
    expect(screen.getByLabelText('Marcar página')).toBeOnTheScreen();
    fireEvent.press(pagina());
    fireEvent.press(screen.getByText('Salvos (1)'));
    fireEvent.press(screen.getByLabelText('Exemplo: A dívida que eu escondia · Dinheiro'));
    expect(screen.getByText('Página 2 de 3')).toBeOnTheScreen();
    fireEvent.press(screen.getByLabelText('Desmarcar página'));
    expect(useMarcadores.getState().marcadores).toEqual([]);
  });

  it('abre na posição marcada em outra história', async () => {
    const marcador = {
      experienciaId: 'e0000000-0000-4000-8000-000000000002',
      revisaoId: 'a0000000-0000-4000-8000-000000000002',
      posicao: 95,
      titulo: 'Outra',
      tema: 'dinheiro' as const,
    };
    act(() => {
      useMarcadores.setState({ marcadores: [marcador] });
    });
    await abrirLeitura(DIVIDA);
    fireEvent.press(pagina());
    fireEvent.press(screen.getByText('Salvos (1)'));
    fireEvent.press(screen.getByLabelText('Outra · Dinheiro'));
    expect(screen).toHavePathname('/ler/e0000000-0000-4000-8000-000000000002');
    expect(screen).toHaveSearchParams({ id: marcador.experienciaId, posicao: '95' });
  });

  it('ajusta fonte, tamanho, linhas e tema', async () => {
    await abrirLeitura(DIVIDA);
    fireEvent.press(pagina());
    fireEvent.press(screen.getByText('Aa'));
    fireEvent.press(screen.getByLabelText('Alta legibilidade'));
    fireEvent.press(screen.getByLabelText('Aumentar a letra'));
    fireEvent.press(screen.getByLabelText('Linhas: folgadas'));
    fireEvent.press(screen.getByLabelText('Sépia'));
    expect(usePreferenciasDeLeitura.getState()).toMatchObject({
      fonte: 'legivel',
      tamanho: 20,
      folgada: false,
    });
    expect(usePreferenciaDeTema.getState().escolhida).toBe('sepia');
    act(() => {
      for (let i = 0; i < 9; i++) usePreferenciasDeLeitura.getState().diminuir();
    });
    expect(usePreferenciasDeLeitura.getState().tamanho).toBe(16);
  });

  it('lê em voz alta, vira a página junto e para', async () => {
    await abrirLeitura(DIVIDA);
    fireEvent.press(pagina());
    fireEvent.press(screen.getByText('Ouvir'));
    expect(falar.mock.calls[0]![0]).toBe('Ninguém sabia, mas eu pagava um empréstimo com outro.');
    expect(falar.mock.calls[0]![1]).toMatchObject({ language: 'pt-BR' });
    const terminar = () => act(() => (falar.mock.lastCall![1]!.onDone as () => void)());
    terminar();
    terminar();
    expect(screen.getByText('Página 2 de 3')).toBeOnTheScreen();
    fireEvent.press(screen.getByText('Parar'));
    const falas = falar.mock.calls.length;
    terminar();
    expect(falar).toHaveBeenCalledTimes(falas);
    expect(screen.getByText('Ouvir')).toBeOnTheScreen();
  });

  it('volta ao estado inicial quando termina de ler', async () => {
    await abrirLeitura(DIVIDA);
    falar.mockImplementation((_, opcoes) => (opcoes!.onDone as () => void)());
    fireEvent.press(pagina());
    fireEvent.press(screen.getByText('Ouvir'));
    expect(screen.getByText('Página 3 de 3')).toBeOnTheScreen();
    expect(screen.getByText('Ouvir')).toBeOnTheScreen();
  });

  it('avisa quando o aparelho não tem voz', async () => {
    falar.mockImplementation(() => {
      throw new Error('sem voz');
    });
    await abrirLeitura(DIVIDA);
    fireEvent.press(pagina());
    fireEvent.press(screen.getByText('Ouvir'));
    expect(screen.getByText('Este aparelho não permitiu a leitura em voz alta.')).toBeOnTheScreen();
  });

  it('avisa quando a história não existe', async () => {
    renderRouter('./app', { initialUrl: '/ler/desconhecida' });
    expect(await screen.findByText('Não encontrei esta história.')).toBeOnTheScreen();
    fireEvent.press(screen.getByText('Ir para o livro'));
    await waitFor(() => expect(screen).toHavePathname('/livro'));
  });
});
