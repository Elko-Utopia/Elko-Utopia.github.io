/** MakeCode Arcade 16-color palette (index 0 = transparent, packed little-endian ABGR Uint32). */
export const PALETTE_U32 = new Uint32Array([
  0xff000000, // 0: transparent/black mask
  0xffffffff, // 1: #ffffff
  0xff2121ff, // 2: #ff2121
  0xffc493ff, // 3: #ff93c4
  0xff3581ff, // 4: #ff8135
  0xff09f6ff, // 5: #fff609
  0xffa39c24, // 6: #249ca3
  0xff52dc78, // 7: #78dc52
  0xffad3f00, // 8: #003fad
  0xfffff287, // 9: #87f2ff
  0xffc42e8e, // 10: #8e2ec4
  0xff9f83a4, // 11: #a4839f
  0xff6c405c, // 12: #5c406c
  0xffc4cde5, // 13: #e5cdc4
  0xff3d4691, // 14: #91463d
  0xff000000, // 15: #000000
]);

/** Exact MakeCode Arcade image.font5 table: 6x5 glyphs (8 bytes/entry: uint16LE codepoint + 6 column bytes). */
const FONT5_HEX =
  '20000000000000002100001700000000220000030003000023000a1f0a1f0a0024000a17151d0a002500130904121900' +
  '26000a15150a100027000003000000002800000e11000000290000110e0000002a00000a040a00002b0000040e040000' +
  '2c000010080000002d000004040400002e000008000000002f0010080402010030000e11110e0000310000121f100000' +
  '320019151512000033000911150b000034000c0a091f0800350017151515090036000814161508003700110905030100' +
  '38000a1515150a00390002150d0502003a00000a000000003b0000100a0000003c0000040a1100003d00000a0a0a0000' +
  '3e0000110a0400003f0002011505020040000e1115090e0041001e05051e000042001f15150a000043000e1111110000' +
  '44001f11110e000045001f151511000046001f050501000047000e1111150c0048001f04041f00004900111f11000000' +
  '4a000911110f01004b001f040a1100004c001f10101000004d001f0204021f004e001f0204081f004f000e11110e0000' +
  '50001f0505020000510006091916000052001f05050a10005300121515090000540001011f01010055000f10100f0000' +
  '560007081008070057001f0804081f0058001b04041b0000590001021c0201005a001915131100005b00001f11110000' +
  '5c000102040810005d000011111f00005e000002010200005f00101010101000600000010200000061000c12121e1000' +
  '62001f141408000063000c121212000064000814141f000065000e15151200006600041e0501000067000215150f0000' +
  '68001f04041800006900001d000000006a000010100d00006b001f040a1000006c00000f101000006d001e0204021e00' +
  '6e001e02021c00006f000c12120c000070001e0a0a0400007100040a0a1e000072001c0202020000730010140a020000' +
  '7400000f1414100075000e10101e1000760006081008060077001e1008101e007800120c0c1200007900121408040200' +
  '7a00121a161200007b0000041f1100007c00001f000000007d00111f040000007e00000404080800d3000c1213130c00' +
  'f3000c12130d000004010e05051e100005010609191f080006010c121313120007010c121313000018010f0b1b190000' +
  '19010e151d1a000041011f14121000004201100f1412000043011f0205081f0044011e03031c00005a0110140b030200' +
  '5b0110140b0300007901121a171300007a01121a171300007b01121b171200007c01121b17120000';

export interface FontSpec {
  charWidth: number;
  charHeight: number;
  glyphs: Map<number, Uint8Array>;
}

const font5Glyphs = new Map<number, Uint8Array>();
for (let i = 0; i + 15 < FONT5_HEX.length; i += 16) {
  const b0 = parseInt(FONT5_HEX.slice(i, i + 2), 16);
  const b1 = parseInt(FONT5_HEX.slice(i + 2, i + 4), 16);
  const cp = b0 | (b1 << 8);
  const cols = new Uint8Array(6);
  for (let c = 0; c < 6; c++) {
    cols[c] = parseInt(FONT5_HEX.slice(i + 4 + c * 2, i + 6 + c * 2), 16);
  }
  font5Glyphs.set(cp, cols);
}

export const FONT5: FontSpec = {
  charWidth: 6,
  charHeight: 5,
  glyphs: font5Glyphs,
};

/** 4bpp-compatible indexed pixel surface mirroring MakeCode Arcade Image. */
export class PxtImage {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8Array;

  constructor(width: number, height: number, data?: Uint8Array) {
    this.width = Math.max(0, width | 0);
    this.height = Math.max(0, height | 0);
    this.data = data ?? new Uint8Array(this.width * this.height);
  }

  setPixel(x: number, y: number, c: number): void {
    x |= 0;
    y |= 0;
    if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
      this.data[x + y * this.width] = c & 15;
    }
  }

  getPixel(x: number, y: number): number {
    x |= 0;
    y |= 0;
    if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
      return this.data[x + y * this.width];
    }
    return 0;
  }

  fill(c: number): void {
    this.data.fill(c & 15);
  }

  fillRect(x: number, y: number, w: number, h: number, c: number): void {
    x |= 0;
    y |= 0;
    w |= 0;
    h |= 0;
    if (w <= 0 || h <= 0 || x >= this.width || y >= this.height || x + w <= 0 || y + h <= 0) return;
    let x2 = x + w - 1;
    let y2 = y + h - 1;
    if (x < 0) x = 0;
    if (y < 0) y = 0;
    if (x2 >= this.width) x2 = this.width - 1;
    if (y2 >= this.height) y2 = this.height - 1;
    const span = x2 - x + 1;
    let rows = y2 - y + 1;
    let ptr = x + y * this.width;
    const col = c & 15;
    while (rows-- > 0) {
      this.data.fill(col, ptr, ptr + span);
      ptr += this.width;
    }
  }

  drawRect(x: number, y: number, w: number, h: number, c: number): void {
    x |= 0;
    y |= 0;
    w |= 0;
    h |= 0;
    if (w <= 0 || h <= 0) return;
    this.fillRect(x, y, w, 1, c);
    if (h > 1) {
      this.fillRect(x, y + h - 1, w, 1, c);
      if (h > 2) {
        this.fillRect(x, y + 1, 1, h - 2, c);
        if (w > 1) this.fillRect(x + w - 1, y + 1, 1, h - 2, c);
      }
    }
  }

  drawLine(x0: number, y0: number, x1: number, y1: number, c: number): void {
    x0 |= 0;
    y0 |= 0;
    x1 |= 0;
    y1 |= 0;
    const col = c & 15;
    const dx = Math.abs(x1 - x0);
    const sx = x0 < x1 ? 1 : -1;
    const dy = -Math.abs(y1 - y0);
    const sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    const W = this.width;
    const H = this.height;
    const d = this.data;
    while (true) {
      if (x0 >= 0 && x0 < W && y0 >= 0 && y0 < H) {
        d[x0 + y0 * W] = col;
      }
      if (x0 === x1 && y0 === y1) break;
      const e2 = err << 1;
      if (e2 >= dy) {
        err += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y0 += sy;
      }
    }
  }

  drawImage(from: PxtImage, x: number, y: number): void {
    this.blitCore(from, x, y, true, false);
  }

  drawTransparentImage(from: PxtImage, x: number, y: number): void {
    this.blitCore(from, x, y, false, false);
  }

  overlapsWith(other: PxtImage, dx: number, dy: number): boolean {
    return this.blitCore(other, dx, dy, false, true);
  }

  private blitCore(from: PxtImage, x: number, y: number, opaque: boolean, overlapOnly: boolean): boolean {
    if (!from) return false;
    x |= 0;
    y |= 0;
    const sw = from.width;
    const sh = from.height;
    const dw = this.width;
    const dh = this.height;
    if (x + sw <= 0 || x >= dw || y + sh <= 0 || y >= dh) return false;

    const startX = x < 0 ? -x : 0;
    const endX = x + sw > dw ? dw - x : sw;
    const startY = y < 0 ? -y : 0;
    const endY = y + sh > dh ? dh - y : sh;
    const span = endX - startX;
    if (span <= 0 || endY <= startY) return false;

    const src = from.data;
    const dst = this.data;

    for (let sy = startY; sy < endY; sy++) {
      let sPtr = sy * sw + startX;
      let dPtr = (y + sy) * dw + (x + startX);
      if (overlapOnly) {
        for (let k = 0; k < span; k++, sPtr++, dPtr++) {
          if (src[sPtr] && dst[dPtr]) return true;
        }
      } else if (opaque) {
        dst.set(src.subarray(sPtr, sPtr + span), dPtr);
      } else {
        for (let k = 0; k < span; k++, sPtr++, dPtr++) {
          const px = src[sPtr];
          if (px) dst[dPtr] = px;
        }
      }
    }
    return false;
  }

  clone(): PxtImage {
    return new PxtImage(this.width, this.height, new Uint8Array(this.data));
  }

  print(text: string, x: number, y: number, color = 1, font: FontSpec = FONT5): void {
    x |= 0;
    y |= 0;
    const col = (color || 1) & 15;
    const x0 = x;
    const W = this.width;
    const H = this.height;
    const d = this.data;
    const str = String(text ?? '');
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      if (ch === 10) {
        y += font.charHeight + 2;
        x = x0;
        continue;
      }
      if (ch < 32) continue;
      const cols = font.glyphs.get(ch);
      if (cols) {
        for (let cx = 0; cx < cols.length; cx++) {
          const px = x + cx;
          if (px < 0 || px >= W) continue;
          const bits = cols[cx];
          if (!bits) continue;
          for (let cy = 0; cy < font.charHeight; cy++) {
            if (bits & (1 << cy)) {
              const py = y + cy;
              if (py >= 0 && py < H) d[px + py * W] = col;
            }
          }
        }
      }
      x += font.charWidth;
    }
  }

  printCenter(text: string, y: number, color = 1, font: FontSpec = FONT5): void {
    const str = String(text ?? '');
    const w = str.length * font.charWidth;
    this.print(str, (this.width - w) / 2, y, color, font);
  }
}

export function createImage(w: number, h: number): PxtImage {
  return new PxtImage(w, h);
}

const imgTemplateCache = new WeakMap<TemplateStringsArray, PxtImage>();

export function parseImgTemplate(strings: TemplateStringsArray, ...values: unknown[]): PxtImage {
  if (values.length === 0) {
    const cached = imgTemplateCache.get(strings);
    if (cached) return cached.clone();
  }
  let raw = strings[0];
  for (let i = 0; i < values.length; i++) raw += String(values[i]) + strings[i + 1];

  const rows: number[][] = [];
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const row: number[] = [];
    for (let i = 0; i < trimmed.length; i++) {
      const ch = trimmed[i];
      if (ch === ' ' || ch === '\t') continue;
      if (ch === '.') {
        row.push(0);
      } else {
        const n = parseInt(ch, 16);
        row.push(Number.isNaN(n) ? 0 : n & 15);
      }
    }
    if (row.length > 0) rows.push(row);
  }

  const h = rows.length;
  const w = rows.reduce((m, r) => Math.max(m, r.length), 0);
  const out = new PxtImage(w, h);
  for (let y = 0; y < h; y++) {
    const row = rows[y];
    const base = y * w;
    for (let x = 0; x < row.length; x++) {
      out.data[base + x] = row[x];
    }
  }
  if (values.length === 0) {
    imgTemplateCache.set(strings, out);
    return out.clone();
  }
  return out;
}

export function parseHexTemplate(strings: TemplateStringsArray, ...values: unknown[]): Uint8Array {
  let raw = strings[0];
  for (let i = 0; i < values.length; i++) raw += String(values[i]) + strings[i + 1];
  const clean = raw.replace(/\s+/g, '');
  const len = clean.length >> 1;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16) || 0;
  }
  return bytes;
}
