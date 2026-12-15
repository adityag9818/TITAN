import { GRAPHICS_PROFILES, type GraphicsPreset } from './Config';
export class PerformanceManager {
  private frames = 0; private elapsed = 0; private fps = 0; private cooldown = 0;
  constructor(private onChange: (preset: GraphicsPreset) => void, private preset: GraphicsPreset = 'LOW') {}
  update(dt: number): number {
    this.frames++; this.elapsed += dt;
    if (this.elapsed >= 1) {
      this.fps = Math.round(this.frames / this.elapsed); this.frames = 0; this.elapsed = 0;
      if (++this.cooldown > 8 && this.fps < 22 && this.preset !== 'LOW') {
        this.cooldown = 0; this.setPreset(this.preset === 'HIGH' ? 'MEDIUM' : 'LOW');
      }
    }
    return this.fps;
  }
  setPreset(p: GraphicsPreset): void { if (p !== this.preset) { this.preset = p; this.onChange(p); } }
  getProfile() { return GRAPHICS_PROFILES[this.preset]; }
  getPreset() { return this.preset; }
}
