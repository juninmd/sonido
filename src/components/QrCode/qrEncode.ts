// Codificador de QR Code (ISO/IEC 18004): modo byte, correção M, versões 1 a 15 (até 412 bytes).
// Cobre o Pix copia e cola, links e textos curtos, sem dependência.

/** Por versão: bytes de correção por bloco, blocos do grupo 1 e seus dados, blocos do grupo 2 e seus dados. */
const BLOCKS: [number, number, number, number?, number?][] = [
  [10, 1, 16],
  [16, 1, 28],
  [26, 1, 44],
  [18, 2, 32],
  [24, 2, 43],
  [16, 4, 27],
  [18, 4, 31],
  [22, 2, 38, 2, 39],
  [22, 3, 36, 2, 37],
  [26, 4, 43, 1, 44],
  [30, 1, 50, 4, 51],
  [22, 6, 36, 2, 37],
  [22, 8, 37, 1, 38],
  [24, 4, 40, 5, 41],
  [24, 5, 41, 5, 42],
];

const ALIGN = [
  [],
  [6, 18],
  [6, 22],
  [6, 26],
  [6, 30],
  [6, 34],
  [6, 22, 38],
  [6, 24, 42],
  [6, 26, 46],
  [6, 28, 50],
  [6, 30, 54],
  [6, 32, 58],
  [6, 34, 62],
  [6, 26, 46, 66],
  [6, 26, 48, 70],
];

// Aritmética no corpo GF(256) com o polinômio 0x11D.
const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
for (let i = 0, v = 1; i < 255; i++) {
  EXP[i] = EXP[i + 255] = v;
  LOG[v] = i;
  v <<= 1;
  if (v & 0x100) v ^= 0x11d;
}
const mul = (a: number, b: number) => (a && b ? (EXP[(LOG[a] as number) + (LOG[b] as number)] as number) : 0);

/** Bytes de correção de Reed-Solomon: o resto da divisão pelo polinômio gerador. */
function ecc(data: number[], length: number): number[] {
  let generator = [1];
  for (let i = 0; i < length; i++) {
    generator = [...generator, 0].map((c, j) => c ^ mul(generator[j - 1] ?? 0, EXP[i] as number));
  }
  const rest = new Array<number>(length).fill(0);
  for (const byte of data) {
    const factor = byte ^ (rest.shift() as number);
    rest.push(0);
    for (let i = 0; i < length; i++) rest[i] = (rest[i] as number) ^ mul(generator[i + 1] as number, factor);
  }
  return rest;
}

const capacity = (v: number) => {
  const [, n1, d1, n2 = 0, d2 = 0] = BLOCKS[v - 1] as (typeof BLOCKS)[number];
  return n1 * d1 + n2 * d2;
};

function codewords(bytes: Uint8Array, version: number): number[] {
  const total = capacity(version);
  const bits: number[] = [];
  const push = (value: number, size: number) => {
    for (let i = size - 1; i >= 0; i--) bits.push((value >>> i) & 1);
  };
  push(0b0100, 4);
  push(bytes.length, version < 10 ? 8 : 16);
  for (const b of bytes) push(b, 8);
  push(0, Math.min(4, total * 8 - bits.length));
  push(0, (8 - (bits.length % 8)) % 8);
  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) data.push(Number.parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let i = 0; data.length < total; i++) data.push(i % 2 ? 0x11 : 0xec);

  const [eccLength, n1, d1, n2 = 0, d2 = 0] = BLOCKS[version - 1] as (typeof BLOCKS)[number];
  const blocks: number[][] = [];
  let offset = 0;
  for (const size of [...Array<number>(n1).fill(d1), ...Array<number>(n2).fill(d2)]) {
    blocks.push(data.slice(offset, offset + size));
    offset += size;
  }
  const checks = blocks.map((b) => ecc(b, eccLength));
  // Intercala os blocos: um byte de cada por vez.
  const out: number[] = [];
  for (let i = 0; i < Math.max(d1, d2); i++) {
    for (const b of blocks) if (i < b.length) out.push(b[i] as number);
  }
  for (let i = 0; i < eccLength; i++) for (const c of checks) out.push(c[i] as number);
  return out;
}

/** Código BCH usado nas faixas de formato e de versão. */
function bch(value: number, poly: number, bits: number) {
  let rest = value;
  for (let i = 0; i < bits; i++) rest = (rest << 1) ^ ((rest >>> (bits - 1)) * poly);
  return (value << bits) | rest;
}

const MASKS: ((r: number, c: number) => boolean)[] = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (_, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

function penalty(m: boolean[][]) {
  const n = m.length;
  let score = 0;
  let dark = 0;
  const finder = /(?=10111010000|00001011101)/g;
  for (let i = 0; i < n; i++) {
    for (const line of [m[i] as boolean[], m.map((row) => row[i] as boolean)]) {
      const text = line.map(Number).join("");
      for (const run of text.match(/0{5,}|1{5,}/g) ?? []) score += run.length - 2;
      score += 40 * (text.match(finder)?.length ?? 0);
    }
    for (let j = 0; j < n; j++) {
      const v = (m[i] as boolean[])[j];
      if (v) dark++;
      if (i && j && v === m[i - 1]?.[j] && v === m[i]?.[j - 1] && v === m[i - 1]?.[j - 1]) score += 3;
    }
  }
  return score + Math.floor(Math.abs((dark * 100) / (n * n) - 50) / 5) * 10;
}

/** Matriz de módulos (`true` = escuro) do texto. Lança erro quando o texto passa de 412 bytes. */
export function qrEncode(text: string): boolean[][] {
  const bytes = new TextEncoder().encode(text);
  const version = BLOCKS.findIndex((_, i) => bytes.length + (i + 1 < 10 ? 2 : 3) <= capacity(i + 1)) + 1;
  if (!version) throw new RangeError(`QR Code: texto com ${bytes.length} bytes passa do limite de 412`);

  const n = version * 4 + 17;
  const grid = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  const fixed = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  const set = (r: number, c: number, dark: boolean) => {
    if (r < 0 || c < 0 || r >= n || c >= n) return;
    (grid[r] as boolean[])[c] = dark;
    (fixed[r] as boolean[])[c] = true;
  };

  for (let i = 0; i < n; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  for (const [row, col] of [
    [3, 3],
    [3, n - 4],
    [n - 4, 3],
  ] as const) {
    for (let r = -4; r <= 4; r++) {
      for (let c = -4; c <= 4; c++) {
        const ring = Math.max(Math.abs(r), Math.abs(c));
        set(row + r, col + c, ring !== 2 && ring !== 4);
      }
    }
  }
  const centers = ALIGN[version - 1] as number[];
  for (const r of centers) {
    for (const c of centers) {
      // Os três cantos já têm o padrão de localização.
      if (fixed[r]?.[c] && !(r === 6 || c === 6)) continue;
      if ((r === 6 && c === 6) || (r === 6 && c === n - 7) || (r === n - 7 && c === 6)) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) set(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
      }
    }
  }

  const format = (mask: number) => {
    // Nível M = bits 00.
    const bits = bch(mask, 0x537, 10) ^ 0x5412;
    const bit = (i: number) => ((bits >>> i) & 1) === 1;
    for (let i = 0; i < 6; i++) set(i, 8, bit(i));
    set(7, 8, bit(6));
    set(8, 8, bit(7));
    set(8, 7, bit(8));
    for (let i = 9; i < 15; i++) set(8, 14 - i, bit(i));
    for (let i = 0; i < 8; i++) set(8, n - 1 - i, bit(i));
    for (let i = 8; i < 15; i++) set(n - 15 + i, 8, bit(i));
    set(n - 8, 8, true);
  };
  format(0);
  if (version >= 7) {
    const bits = bch(version, 0x1f25, 12);
    for (let i = 0; i < 18; i++) {
      const dark = ((bits >>> i) & 1) === 1;
      const a = n - 11 + (i % 3);
      const b = Math.floor(i / 3);
      set(b, a, dark);
      set(a, b, dark);
    }
  }

  // Dados em ziguezague, de baixo para cima, em pares de colunas.
  const data = codewords(bytes, version);
  let index = 0;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < n; step++) {
      const row = (right + 1) & 2 ? step : n - 1 - step;
      for (const col of [right, right - 1]) {
        if (fixed[row]?.[col]) continue;
        (grid[row] as boolean[])[col] = (((data[index >>> 3] ?? 0) >>> (7 - (index & 7))) & 1) === 1;
        index++;
      }
    }
  }

  let best: boolean[][] = grid;
  let low = Number.POSITIVE_INFINITY;
  MASKS.forEach((test, mask) => {
    format(mask);
    const candidate = grid.map((row, r) => row.map((v, c) => (fixed[r]?.[c] ? v : v !== test(r, c))));
    const score = penalty(candidate);
    if (score < low) {
      low = score;
      best = candidate;
    }
  });
  return best;
}
