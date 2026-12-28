import { contraste } from './contraste';
import { coresDosTemas, ehTema, TEMAS } from './temas';
import { APARENCIAS, coresDe } from './tokens';

describe('temas do livro', () => {
  it.each(APARENCIAS.flatMap((a) => TEMAS.map((t) => [a, t] as const)))(
    'na aparência %s, %s é legível na coluna e na página',
    (aparencia, tema) => {
      const razao = contraste(coresDosTemas(aparencia)[tema], coresDe(aparencia).pagina);
      expect(razao).toBeGreaterThanOrEqual(4.5);
    },
  );

  it('reconhece só os temas do contrato', () => {
    expect(ehTema('saude-emocional')).toBe(true);
    expect(ehTema('culinaria')).toBe(false);
    expect(ehTema(undefined)).toBe(false);
  });
});
