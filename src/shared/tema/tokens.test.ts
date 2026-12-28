import { contraste } from './contraste';
import { APARENCIAS, coresDe, variaveisDe } from './tokens';

describe.each(APARENCIAS)('aparência %s', (aparencia) => {
  const c = coresDe(aparencia);

  it.each([
    ['tinta sobre página', c.tinta, c.pagina],
    ['tinta sobre fundo', c.tinta, c.fundo],
    ['apagado sobre página', c.apagado, c.pagina],
    ['apagado sobre fundo', c.apagado, c.fundo],
    ['texto do botão principal', c.sobre, c.destaque],
  ])('%s tem contraste de leitura', (_, texto, fundo) => {
    expect(contraste(texto, fundo)).toBeGreaterThanOrEqual(4.5);
  });

  it('vira variáveis CSS', () => {
    expect(variaveisDe(aparencia)['--pagina']).toBe(c.pagina);
  });
});
