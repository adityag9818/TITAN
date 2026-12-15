import { NoiseGenerator } from './NoiseGenerator';
export class HeightmapGenerator {
  constructor(private noise: NoiseGenerator) {}
  sample(worldX: number, worldZ: number): number {
    const x = worldX / 11_000, z = worldZ / 11_000;
    const warpX = this.noise.fbm(x + 17, z - 31, 3) * .8;
    const warpZ = this.noise.fbm(x - 43, z + 9, 3) * .8;
    const continental = this.noise.fbm((x + warpX) * .75, (z + warpZ) * .75, 5);
    const ridge = this.noise.ridged((x + warpX) * 1.6, (z + warpZ) * 1.6, 5);
    const hills = this.noise.fbm(x * 5.5, z * 5.5, 4) * 34;
    const mountainMask = Math.max(0, continental + .12);
    const mountains = Math.pow(ridge, 2.15) * mountainMask * 1_050;
    const broad = continental * 270;
    const basin = this.noise.fbm(x * .34 + 100, z * .34 - 100, 3) * 70;
    return broad + mountains + hills + basin - 35;
  }
  generate(originX: number, originZ: number, size: number, resolution: number): Float32Array {
    const result = new Float32Array(resolution * resolution);
    for (let z = 0; z < resolution; z++) for (let x = 0; x < resolution; x++) {
      const wx = originX + size * x / (resolution - 1);
      const wz = originZ + size * z / (resolution - 1);
      result[z * resolution + x] = this.sample(wx, wz);
    }
    return result;
  }
}
