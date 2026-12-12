export interface GarmentItem {
  x: number;
  y: number;
  w: number;
  h: number;
  hookX: number;
  t1: string;
  t2: string;
  d1: string;
  d2: string;
  mat: string;
  col: string;
  size: string;
}

const proxy = (url: string, w: number) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(url)}&w=${w}&q=85`;

export const SHEET_SPRITE = proxy(
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_121624_09fa35c4-680e-46a5-b6a9-8acd429bce67.png',
  3312
);

export const SHEET_SMOCK = proxy(
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_121448_68442996-20c3-4f65-8f3d-56d2b6df8152.png',
  2048
);

export const SHEET_FABRIC = proxy(
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_132947_dc18692c-66e4-447b-a11e-167b3bcadefb.png',
  3312
);

export const SHEET_DETAIL = proxy(
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_132948_27322be0-e8d1-436a-a229-09ef6371cb98.png',
  3312
);

export const ITEMS: GarmentItem[] = [
  {
    x: 120, y: 54, w: 560, h: 742, hookX: 404,
    t1: 'SMOCK', t2: 'DRESS',
    d1: 'Soft brushed cotton with hand', d2: 'smocking. Made for play and naps.',
    mat: 'ORGANIC COTTON', col: 'PERIWINKLE / BLUSH / CLOUD', size: '2Y / 4Y / 6Y',
  },
  {
    x: 982, y: 56, w: 508, h: 708, hookX: 1244,
    t1: 'MUSLIN', t2: 'DRESS',
    d1: 'Airy double gauze with little', d2: 'flutter sleeves for warm days.',
    mat: 'COTTON MUSLIN', col: 'CLOUD WHITE', size: '2Y / 4Y / 6Y',
  },
  {
    x: 1792, y: 62, w: 558, h: 588, hookX: 2067,
    t1: 'POINTELLE', t2: 'CARDIGAN',
    d1: 'Fine pointelle knit with wooden', d2: 'buttons. Light and easy to layer.',
    mat: 'COTTON KNIT', col: 'BLUSH', size: '1Y / 2Y / 4Y',
  },
  {
    x: 2638, y: 54, w: 514, h: 726, hookX: 2893,
    t1: 'DENIM', t2: 'DUNGAREE',
    d1: 'Washed soft denim with a full', d2: 'skirt and adjustable straps.',
    mat: 'COTTON DENIM', col: 'PERIWINKLE WASH', size: '2Y / 4Y / 6Y',
  },
  {
    x: 110, y: 865, w: 596, h: 652, hookX: 406,
    t1: 'RUFFLE', t2: 'BLOUSE',
    d1: 'Crinkled cotton with a wide', d2: 'ruffle collar and puff sleeves.',
    mat: 'COTTON CRINKLE', col: 'LILAC GREY', size: '2Y / 4Y / 6Y',
  },
  {
    x: 938, y: 869, w: 610, h: 650, hookX: 1234,
    t1: 'BRODERIE', t2: 'SMOCK',
    d1: 'Broderie anglaise with frilled', d2: 'shoulders and a roomy cut.',
    mat: 'COTTON BRODERIE', col: 'CLOUD WHITE', size: '2Y / 4Y / 6Y',
  },
  {
    x: 1844, y: 855, w: 456, h: 718, hookX: 2067,
    t1: 'LINEN', t2: 'PINAFORE',
    d1: 'Washed linen with button straps', d2: 'and two deep patch pockets.',
    mat: 'LINEN 100%', col: 'BLUSH', size: '2Y / 4Y / 6Y',
  },
  {
    x: 2614, y: 861, w: 570, h: 630, hookX: 2895,
    t1: 'SOFT KNIT', t2: 'JUMPER',
    d1: 'Open-stitch cotton knit with a', d2: 'gentle, easy round neck.',
    mat: 'COTTON KNIT', col: 'PERIWINKLE', size: '1Y / 2Y / 4Y',
  },
  {
    x: 112, y: 1661, w: 592, h: 712, hookX: 407,
    t1: 'FRILL', t2: 'DRESS',
    d1: 'Pintucked cotton with frilled', d2: 'shoulders and elastic cuffs.',
    mat: 'ORGANIC COTTON', col: 'CLOUD WHITE', size: '2Y / 4Y / 6Y',
  },
  {
    x: 996, y: 1661, w: 492, h: 716, hookX: 1237,
    t1: 'POCKET', t2: 'PINAFORE',
    d1: 'Soft twill with frilled straps', d2: 'and pockets for small treasures.',
    mat: 'COTTON TWILL', col: 'LILAC GREY', size: '2Y / 4Y / 6Y',
  },
  {
    x: 1832, y: 1663, w: 478, h: 714, hookX: 2067,
    t1: 'GINGHAM', t2: 'DRESS',
    d1: 'Smocked gingham with short', d2: 'puff sleeves for sunny days.',
    mat: 'COTTON GINGHAM', col: 'BLUSH / CREAM', size: '2Y / 4Y / 6Y',
  },
  {
    x: 2682, y: 1673, w: 434, h: 630, hookX: 2894,
    t1: 'QUILTED', t2: 'VEST',
    d1: 'Lightly quilted with wooden', d2: 'buttons. Warm, never bulky.',
    mat: 'COTTON QUILT', col: 'PALE PERIWINKLE', size: '1Y / 2Y / 4Y',
  },
];

export const FAB_COLS: [number, number][] = [[0, 805], [836, 1638], [1668, 2476], [2506, 3311]];
export const FAB_ROWS: [number, number][] = [[0, 803], [834, 1633], [1664, 2479]];
export const DET_COLS: [number, number][] = [[0, 811], [842, 1640], [1671, 2470], [2501, 3311]];
export const DET_ROWS: [number, number][] = [[0, 804], [835, 1635], [1668, 2479]];

export const SLOT_X = [352, 440, 505, 565, 620, 670, 716, 758, 796, 831, 863, 893];

export const SCALE_TABLE: [number, number][] = [
  [352, 0.94],
  [435, 0.905],
  [545, 0.83],
  [670, 0.70],
  [778, 0.57],
  [878, 0.445],
  [958, 0.33],
  [1045, 0.19],
];

export const TABS = [
  { name: 'ON HANGER', count: '01 / 03', caption: 'Hung on a little wooden hanger.' },
  { name: 'FABRIC', count: '02 / 03', caption: 'Soft to the touch, washed for comfort.' },
  { name: 'DETAIL', count: '03 / 03', caption: 'Small touches, sewn to last.' },
] as const;

export function railY(x: number): number {
  return 5 + 0.641 * (x - 330);
}

export function slotX(slot: number): number {
  if (slot < 0) return 352 + slot * 120;
  if (slot >= 11) return SLOT_X[11];
  const i = Math.floor(slot);
  const f = slot - i;
  return SLOT_X[i] + (SLOT_X[i + 1] - SLOT_X[i]) * f;
}

export function scaleForX(x: number): number {
  if (x <= SCALE_TABLE[0][0]) return SCALE_TABLE[0][1];
  for (let i = 1; i < SCALE_TABLE.length; i++) {
    const [x1, s1] = SCALE_TABLE[i];
    if (x <= x1) {
      const [x0, s0] = SCALE_TABLE[i - 1];
      return s0 + ((x - x0) / (x1 - x0)) * (s1 - s0);
    }
  }
  return SCALE_TABLE[SCALE_TABLE.length - 1][1];
}
