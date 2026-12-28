import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, fireEvent, renderRouter, screen, waitFor } from 'expo-router/testing-library';

import { i18n } from '@/shared/i18n/i18n';
import { usePreferenciaDeTema } from '@/shared/tema/preferenciaDeTema';

const abrir = (initialUrl: string) => renderRouter('./app', { initialUrl });

describe('entrada, temas e sumário', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    await i18n.changeLanguage('pt-BR');
    act(() => {
      usePreferenciaDeTema.setState({ escolhida: null });
    });
  });

  it('a entrada convida, mostra as histórias e o que vem em breve', async () => {
    abrir('/');
    expect(await screen.findByText('Você não precisa descobrir tudo sozinho.')).toBeOnTheScreen();
    expect(await screen.findByText('Exemplo: A dívida que eu escondia')).toBeOnTheScreen();
    expect(await screen.findByLabelText('Família, Em breve')).toBeOnTheScreen();
    expect(screen.queryByLabelText('Dinheiro, Em breve')).toBeNull();
  });

  it('a pergunta leva ao sumário do tema', async () => {
    abrir('/');
    fireEvent.press(await screen.findByText(/o que você cortaria primeiro/));
    fireEvent.press(screen.getByText('Quero ver como se viraram'));
    expect(screen).toHavePathname('/livro/dinheiro');
  });

  it('a pergunta delicada mostra onde buscar ajuda', async () => {
    abrir('/');
    fireEvent.press(await screen.findByText(/poucos meses de vida/));
    expect(screen.getByText(/CVV atende de graça pelo 188/)).toBeOnTheScreen();
  });

  it('vai da entrada à história passando pelas colunas e pelo sumário', async () => {
    abrir('/');
    fireEvent.press(await screen.findByText('Ir para o livro'));
    fireEvent.press(await screen.findByLabelText('Carreira'));
    fireEvent.press(await screen.findByText('Primeiro emprego'));
    fireEvent.press(await screen.findByText('Exemplo: A entrevista em que eu disse que não sabia'));
    expect(screen).toHavePathname('/ler/e0000000-0000-4000-8000-000000000003');
  });

  it('o sumário volta às colunas e troca de tema pelas abas', async () => {
    abrir('/livro/dinheiro');
    expect(await screen.findByText('Dívidas')).toBeOnTheScreen();
    fireEvent.press(screen.getByLabelText('Sumário de Estudos'));
    expect(await screen.findByText('Ainda não há histórias.')).toBeOnTheScreen();
    fireEvent.press(screen.getByText('← Voltar'));
    expect(screen).toHavePathname('/livro');
  });

  it.each([
    ['/livro/culinaria', '/livro'],
    ['/nao/existe', '/'],
  ])('%s leva a %s', async (caminho, destino) => {
    abrir(caminho);
    await waitFor(() => expect(screen).toHavePathname(destino));
  });
});

describe('cabeçalho', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    await i18n.changeLanguage('pt-BR');
    act(() => {
      usePreferenciaDeTema.setState({ escolhida: null });
    });
  });

  it('troca o idioma', async () => {
    abrir('/livro');
    fireEvent.press(await screen.findByLabelText('Idioma'));
    fireEvent.press(screen.getByText('English'));
    expect(await screen.findByLabelText('Money')).toBeOnTheScreen();
    expect(screen.queryByText('Español')).toBeNull();
  });

  it('troca entre claro e escuro', async () => {
    abrir('/livro');
    fireEvent.press(await screen.findByLabelText('Usar tema escuro'));
    fireEvent.press(await screen.findByLabelText('Usar tema claro'));
    expect(usePreferenciaDeTema.getState().escolhida).toBe('claro');
  });

  it('o menu leva ao livro e fecha ao tocar fora', async () => {
    abrir('/');
    fireEvent.press(await screen.findByLabelText('Menu'));
    expect(screen.getByText('Mentoria · Em breve')).toBeOnTheScreen();
    fireEvent.press(screen.getByLabelText('Fechar menu'));
    expect(screen.queryByText('Mentoria · Em breve')).toBeNull();
    fireEvent.press(screen.getByLabelText('Menu'));
    fireEvent.press(screen.getByText('Livro'));
    expect(screen).toHavePathname('/livro');
  });
});
