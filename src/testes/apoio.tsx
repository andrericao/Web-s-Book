import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

const LARGURA = 300;
const ALTURA_DA_AREA = 400;

export function medir(elemento: Parameters<typeof fireEvent>[0], height: number) {
  fireEvent(elemento, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: LARGURA, height } } });
}

/** O Jest não calcula alturas: aqui elas são informadas à mão. */
export async function abrirLeitura(caminho: string, alturaDoParagrafo = 60) {
  renderRouter('./app', { initialUrl: caminho });
  medir(await screen.findByTestId('area-do-texto'), ALTURA_DA_AREA);
  const ocultos = { includeHiddenElements: true };
  medir(screen.getByTestId('medir-titulo', ocultos), 80);
  screen.getAllByTestId(/^medir-\d+$/, ocultos).forEach((p) => medir(p, alturaDoParagrafo));
}
