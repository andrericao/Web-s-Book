import type { Tema } from '@/shared/tema/temas';

/** Forma de um desenho. As marcadas com `cor` usam a cor do tema; as outras, a cor do texto. */
export interface Forma {
  tipo: 'path' | 'ellipse' | 'circle' | 'rect';
  cor?: boolean;
  opacidade?: number;
  transform?: string;
  d?: string;
  cx?: number;
  cy?: number;
  r?: number;
  rx?: number;
  ry?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

/** Traço de cada ícone, numa área de 24 por 24. */
export const ICONES_DOS_TEMAS: Record<Tema, string> = {
  dinheiro:
    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M15 9q-1-2-3-2-3 0-3 2.5t3 2.5 3 2.5-3 2.5q-2 0-3-2M12 5v2M12 17v2',
  carreira: 'M3 8h18v12H3zM9 8V5h6v3M3 13h18',
  familia: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5',
  relacionamentos: 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z',
  'saude-emocional':
    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
  estudos: 'M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14',
};

/** Desenhos da entrada, numa área de 320 por 170. */
export const DESENHOS: Record<Tema, Forma[]> = {
  dinheiro: [
    { tipo: 'path', d: 'M122 62h76M128 62v-12h64v12', cor: true },
    { tipo: 'path', d: 'M124 62q-12 10-12 26v36q0 14 14 14h68q14 0 14-14V88q0-16-12-26' },
    { tipo: 'ellipse', cx: 160, cy: 122, rx: 26, ry: 7, cor: true },
    { tipo: 'ellipse', cx: 160, cy: 110, rx: 26, ry: 7, cor: true },
    { tipo: 'ellipse', cx: 160, cy: 98, rx: 26, ry: 7, cor: true },
    { tipo: 'circle', cx: 232, cy: 130, r: 10, cor: true },
  ],
  carreira: [
    { tipo: 'path', d: 'M50 128h220M70 128v22M250 128v22' },
    { tipo: 'path', d: 'M112 118V66h96v52M100 118h120', cor: true },
    { tipo: 'path', d: 'M232 128v-24h20v24M252 110q10 0 10 8t-10 6' },
    { tipo: 'path', d: 'M76 128V84l20-14M88 62l22 12' },
  ],
  familia: [
    { tipo: 'path', d: 'M60 112h200M84 112l-10 38M236 112l10 38' },
    { tipo: 'ellipse', cx: 110, cy: 104, rx: 26, ry: 6, cor: true },
    { tipo: 'ellipse', cx: 210, cy: 104, rx: 26, ry: 6, cor: true },
    { tipo: 'path', d: 'M142 104V88h36v16M150 80q-6-10 2-18M166 80q-6-10 2-18', cor: true },
    { tipo: 'path', d: 'M160 20v18M140 52q20-24 40 0z' },
  ],
  relacionamentos: [
    { tipo: 'path', d: 'M50 136h220' },
    { tipo: 'path', d: 'M90 92h54v24q0 20-27 20t-27-20zM144 98q18 0 14 14t-18 10', cor: true },
    { tipo: 'path', d: 'M176 92h54v24q0 20-27 20t-27-20zM230 98q18 0 14 14t-18 10' },
    { tipo: 'path', d: 'M118 76q-8-12 2-24M204 76q-8-12 2-24', cor: true },
  ],
  'saude-emocional': [
    { tipo: 'path', d: 'M96 22h128v112H96zM160 22v112M96 78h128' },
    { tipo: 'circle', cx: 192, cy: 50, r: 14, cor: true },
    { tipo: 'path', d: 'M96 134l-24 18M224 134l24 18M82 144h156', cor: true },
  ],
  estudos: [
    { tipo: 'path', d: 'M58 50q50-18 102 6 52-24 102-6v88q-50-18-102 6-52-24-102-6zM160 56v88' },
    {
      tipo: 'path',
      d: 'M80 72q30-8 58 4M80 90q30-8 58 4M80 108q30-8 58 4M182 76q28-12 58-4M182 94q28-12 58-4',
      cor: true,
    },
  ],
};

/** Ondas comuns a todas as marcas d'água, numa área de 400 por 260. */
export const ONDAS: Forma[] = [
  { tipo: 'path', d: 'M0 214C62 168 128 236 206 200S330 112 400 132V260H0z', opacidade: 0.05 },
  { tipo: 'path', d: 'M0 240C84 204 150 262 236 232S350 186 400 196V260H0z', opacidade: 0.06 },
];

/** Marca d'água de cada tema, na mesma área das ondas. */
export const MARCAS_DAGUA: Record<Tema, Forma[]> = {
  dinheiro: [
    { tipo: 'path', d: 'M284 196v11c0 6 15 11 34 11s34-5 34-11v-11z', opacidade: 0.09 },
    { tipo: 'ellipse', cx: 318, cy: 196, rx: 34, ry: 11, opacidade: 0.13 },
    { tipo: 'path', d: 'M284 180v11c0 6 15 11 34 11s34-5 34-11v-11z', opacidade: 0.09 },
    { tipo: 'ellipse', cx: 318, cy: 180, rx: 34, ry: 11, opacidade: 0.13 },
    { tipo: 'path', d: 'M284 164v11c0 6 15 11 34 11s34-5 34-11v-11z', opacidade: 0.09 },
    { tipo: 'ellipse', cx: 318, cy: 164, rx: 34, ry: 11, opacidade: 0.13 },
    { tipo: 'path', d: 'M284 148v11c0 6 15 11 34 11s34-5 34-11v-11z', opacidade: 0.09 },
    { tipo: 'ellipse', cx: 318, cy: 148, rx: 34, ry: 11, opacidade: 0.13 },
    { tipo: 'path', d: 'M212 204v11c0 6 15 11 34 11s34-5 34-11v-11z', opacidade: 0.07 },
    { tipo: 'ellipse', cx: 246, cy: 204, rx: 34, ry: 11, opacidade: 0.11 },
    { tipo: 'path', d: 'M212 188v11c0 6 15 11 34 11s34-5 34-11v-11z', opacidade: 0.07 },
    { tipo: 'ellipse', cx: 246, cy: 188, rx: 34, ry: 11, opacidade: 0.11 },
    { tipo: 'circle', cx: 356, cy: 92, r: 15, opacidade: 0.08 },
    { tipo: 'circle', cx: 300, cy: 112, r: 8, opacidade: 0.07 },
  ],
  carreira: [
    { tipo: 'rect', rx: 7, x: 218, y: 188, width: 30, height: 34, opacidade: 0.08 },
    { tipo: 'rect', rx: 7, x: 254, y: 164, width: 30, height: 58, opacidade: 0.08 },
    { tipo: 'rect', rx: 7, x: 290, y: 138, width: 30, height: 84, opacidade: 0.08 },
    { tipo: 'rect', rx: 7, x: 326, y: 108, width: 30, height: 114, opacidade: 0.08 },
    {
      tipo: 'path',
      d: 'M214 150C250 138 290 110 332 72l-12-4 34-12-6 36-8-10C300 122 258 150 214 160z',
      opacidade: 0.1,
    },
  ],
  familia: [
    { tipo: 'path', d: 'M224 160l62-52 62 52v62h-44v-34a18 18 0 0 0-36 0v34h-44z', opacidade: 0.1 },
    { tipo: 'circle', cx: 366, cy: 150, r: 30, opacidade: 0.08 },
    { tipo: 'circle', cx: 348, cy: 126, r: 20, opacidade: 0.07 },
    { tipo: 'rect', rx: 4, x: 362, y: 168, width: 8, height: 54, opacidade: 0.1 },
  ],
  relacionamentos: [
    {
      tipo: 'path',
      d: 'M0 30C-40 4-34-34-12-34C-4-34 0-26 0-20C0-26 4-34 12-34C34-34 40 4 0 30z',
      transform: 'translate(276 168) scale(1.7)',
      opacidade: 0.09,
    },
    {
      tipo: 'path',
      d: 'M0 30C-40 4-34-34-12-34C-4-34 0-26 0-20C0-26 4-34 12-34C34-34 40 4 0 30z',
      transform: 'translate(336 188) scale(1.25)',
      opacidade: 0.11,
    },
    {
      tipo: 'path',
      d: 'M0 30C-40 4-34-34-12-34C-4-34 0-26 0-20C0-26 4-34 12-34C34-34 40 4 0 30z',
      transform: 'translate(352 100) scale(0.45)',
      opacidade: 0.09,
    },
    {
      tipo: 'path',
      d: 'M0 30C-40 4-34-34-12-34C-4-34 0-26 0-20C0-26 4-34 12-34C34-34 40 4 0 30z',
      transform: 'translate(232 112) scale(0.3)',
      opacidade: 0.08,
    },
  ],
  'saude-emocional': [
    { tipo: 'circle', cx: 320, cy: 150, r: 40, opacidade: 0.1 },
    { tipo: 'circle', cx: 320, cy: 150, r: 60, opacidade: 0.05 },
    {
      tipo: 'path',
      d: 'M0 0C14-10 14-34 0-48C-14-34-14-10 0 0z',
      transform: 'translate(236 222) rotate(-28) scale(1.5)',
      opacidade: 0.09,
    },
    {
      tipo: 'path',
      d: 'M0 0C14-10 14-34 0-48C-14-34-14-10 0 0z',
      transform: 'translate(236 222) rotate(18) scale(1.2)',
      opacidade: 0.08,
    },
    {
      tipo: 'path',
      d: 'M0 0C14-10 14-34 0-48C-14-34-14-10 0 0z',
      transform: 'translate(378 222) rotate(-14) scale(1.6)',
      opacidade: 0.09,
    },
    {
      tipo: 'path',
      d: 'M0 0C14-10 14-34 0-48C-14-34-14-10 0 0z',
      transform: 'translate(378 222) rotate(30) scale(1.1)',
      opacidade: 0.08,
    },
  ],
  estudos: [
    { tipo: 'path', d: 'M214 190q42-20 86 6q44-26 86-6v28q-44-18-86 6q-44-24-86-6z', opacidade: 0.12 },
    {
      tipo: 'path',
      d: 'M224 176q36-16 70 6v12q-34-20-70-6zM306 182q34-22 70-6v12q-36-14-70 6z',
      opacidade: 0.09,
    },
    {
      tipo: 'rect',
      rx: 4,
      x: 262,
      y: 132,
      width: 34,
      height: 24,
      transform: 'rotate(-14 279 144)',
      opacidade: 0.09,
    },
    {
      tipo: 'rect',
      rx: 4,
      x: 318,
      y: 98,
      width: 34,
      height: 24,
      transform: 'rotate(12 335 110)',
      opacidade: 0.08,
    },
    {
      tipo: 'rect',
      rx: 4,
      x: 354,
      y: 58,
      width: 34,
      height: 24,
      transform: 'rotate(-8 371 70)',
      opacidade: 0.06,
    },
  ],
};
