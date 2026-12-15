export class NoiseGenerator {
  private readonly permutation = new Uint8Array(512);
  constructor(seed: string) {
    const values = Array.from({ length: 256 }, (_, i) => i);
    let state = NoiseGenerator.hash(seed);
    for (let i = 255; i > 0; i--) {
      state = (state * 1664525 + 1013904223) >>> 0;
      const j = state % (i + 1); [values[i], values[j]] = [values[j], values[i]];
    }
    for (let i = 0; i < 512; i++) this.permutation[i] = values[i & 255];
  }
  static hash(text: string): number {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  private fade(t: number) { return t * t * t * (t * (t * 6 - 15) + 10); }
  private grad(hash: number, x: number, y: number): number {
    const h = hash & 7; const u = h < 4 ? x : y; const v = h < 4 ? y : x;
    return ((h & 1) ? -u : u) + ((h & 2) ? -2 * v : 2 * v);
  }
  noise2D(x: number, y: number): number {
    const xi = Math.floor(x) & 255, yi = Math.floor(y) & 255;
    const xf = x - Math.floor(x), yf = y - Math.floor(y);
    const u = this.fade(xf), v = this.fade(yf), p = this.permutation;
    const aa = p[p[xi] + yi], ab = p[p[xi] + yi + 1];
    const ba = p[p[xi + 1] + yi], bb = p[p[xi + 1] + yi + 1];
    const x1 = this.lerp(this.grad(aa, xf, yf), this.grad(ba, xf - 1, yf), u);
    const x2 = this.lerp(this.grad(ab, xf, yf - 1), this.grad(bb, xf - 1, yf - 1), u);
    return Math.max(-1, Math.min(1, this.lerp(x1, x2, v) * .5));
  }
  fbm(x: number, y: number, octaves = 5, lacunarity = 2, persistence = .5): number {
    let sum = 0, amplitude = .5, frequency = 1, norm = 0;
    for (let i = 0; i < octaves; i++) {
      sum += this.noise2D(x * frequency, y * frequency) * amplitude;
      norm += amplitude; amplitude *= persistence; frequency *= lacunarity;
    }
    return sum / norm;
  }
  ridged(x: number, y: number, octaves = 5): number {
    let sum = 0, amp = .55, freq = 1, norm = 0;
    for (let i = 0; i < octaves; i++) {
      const n = 1 - Math.abs(this.noise2D(x * freq, y * freq));
      sum += n * n * amp; norm += amp; amp *= .52; freq *= 2.05;
    }
    return sum / norm;
  }
  private lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
}
