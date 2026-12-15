export type GraphicsPreset = 'LOW' | 'MEDIUM' | 'HIGH';
export interface GraphicsProfile {
  pixelRatioCap: number; renderDistanceKm: number; shadowMapSize: number;
  vegetationDensity: number; terrainResolution: number; chunkRadius: number;
}
export const WORLD_CONFIG = {
  widthMeters: 200_000, lengthMeters: 200_000, chunkSizeMeters: 1_000,
  seed: 'TITAN-001', maxLoadedChunks: 49, floatingOriginThreshold: 8_000,
  seaLevel: 0, heightScale: 1
} as const;
export const GRAPHICS_PROFILES: Record<GraphicsPreset, GraphicsProfile> = {
  LOW: { pixelRatioCap: 1, renderDistanceKm: 2.5, shadowMapSize: 512, vegetationDensity: .12, terrainResolution: 25, chunkRadius: 1 },
  MEDIUM: { pixelRatioCap: 1.25, renderDistanceKm: 5, shadowMapSize: 1024, vegetationDensity: .35, terrainResolution: 41, chunkRadius: 2 },
  HIGH: { pixelRatioCap: 1.6, renderDistanceKm: 8, shadowMapSize: 1536, vegetationDensity: .7, terrainResolution: 65, chunkRadius: 3 }
};
