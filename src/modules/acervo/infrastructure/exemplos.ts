import type { Capitulo, Experiencia } from '../domain/acervo';

const CAPITULO = {
  dividas: 'c0000000-0000-4000-8000-000000000001',
  negocio: 'c0000000-0000-4000-8000-000000000002',
  emprego: 'c0000000-0000-4000-8000-000000000003',
  mudanca: 'c0000000-0000-4000-8000-000000000004',
};

export const CAPITULOS_DE_EXEMPLO: Omit<Capitulo, 'totalExperiencias'>[] = [
  { id: CAPITULO.dividas, tema: 'dinheiro', titulo: 'Dívidas' },
  { id: CAPITULO.negocio, tema: 'dinheiro', titulo: 'Primeiro negócio' },
  { id: CAPITULO.emprego, tema: 'carreira', titulo: 'Primeiro emprego' },
  { id: CAPITULO.mudanca, tema: 'carreira', titulo: 'Mudança de área' },
];

const COMUM = {
  autor: { anonimo: true },
  selos: ['VIVENCIA' as const],
  idioma: 'pt-BR',
  numeros: { visualizacoes: 0, assinaturas: 0, comentarios: 0 },
};

/** As mesmas histórias de exemplo do back, sempre identificadas como exemplo (RN10). */
export const EXPERIENCIAS_DE_EXEMPLO: Experiencia[] = [
  {
    ...COMUM,
    id: 'e0000000-0000-4000-8000-000000000001',
    revisaoId: 'a0000000-0000-4000-8000-000000000001',
    tema: 'dinheiro',
    capituloId: CAPITULO.dividas,
    titulo: 'Exemplo: A dívida que eu escondia',
    historia:
      'Ninguém sabia, mas eu pagava um empréstimo com outro. Só parei quando anotei tudo num caderno e contei em casa.',
    ensinamentos: 'Juros crescem em silêncio; a conversa em casa tirou o peso.',
    licao: 'Ponha a dívida no papel e peça ajuda antes de pegar outra.',
    publicadaEm: '2026-12-01T12:00:00Z',
  },
  {
    ...COMUM,
    id: 'e0000000-0000-4000-8000-000000000002',
    revisaoId: 'a0000000-0000-4000-8000-000000000002',
    tema: 'dinheiro',
    capituloId: CAPITULO.negocio,
    titulo: 'Exemplo: Vendi antes de montar a loja',
    historia: 'Eu queria alugar um ponto. Acabei testando as vendas pela vizinhança durante três meses.',
    ensinamentos: 'Dá para descobrir se alguém compra antes de gastar o que não tem.',
    licao: 'Teste pequeno antes de apostar grande.',
    publicadaEm: '2026-12-02T12:00:00Z',
  },
  {
    ...COMUM,
    id: 'e0000000-0000-4000-8000-000000000003',
    revisaoId: 'a0000000-0000-4000-8000-000000000003',
    tema: 'carreira',
    capituloId: CAPITULO.emprego,
    titulo: 'Exemplo: A entrevista em que eu disse que não sabia',
    historia: 'Perguntaram algo que eu nunca tinha feito. Respondi que não sabia e contei como ia aprender.',
    licao: 'Ser honesto sobre o que falta abre mais porta do que fingir.',
    publicadaEm: '2026-12-03T12:00:00Z',
  },
  {
    ...COMUM,
    id: 'e0000000-0000-4000-8000-000000000004',
    revisaoId: 'a0000000-0000-4000-8000-000000000004',
    tema: 'carreira',
    capituloId: CAPITULO.mudanca,
    titulo: 'Exemplo: Recomecei aos quarenta',
    historia:
      'Ninguém acreditava, mas eu resolvi mudar de área. Estudei à noite e comecei ajudando de graça um conhecido.',
    ensinamentos: 'Recomeçar pede paciência e uma reserva para os primeiros meses.',
    licao: 'Comece antes de largar o que paga as contas.',
    publicadaEm: '2026-12-04T12:00:00Z',
  },
];
