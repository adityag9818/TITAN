import { NoiseGenerator } from './NoiseGenerator';
import { HeightmapGenerator } from './HeightmapGenerator';
import { ErosionSystem } from './ErosionSystem';
export class TerrainGenerator {
  readonly heightmap: HeightmapGenerator;
  constructor(seed: string) { this.heightmap = new HeightmapGenerator(new NoiseGenerator(seed)); }
  generate(x: number, z: number, size: number, resolution: number): Float32Array {
    const raw = this.heightmap.generate(x, z, size, resolution);
    return ErosionSystem.smooth(raw, resolution, resolution <= 41 ? 1 : 2);
  }
  heightAt(x: number, z: number): number { return this.heightmap.sample(x, z); }
}
