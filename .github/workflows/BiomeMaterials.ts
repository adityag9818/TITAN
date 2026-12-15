import * as THREE from 'three';
import { BIOMES, type BiomeId } from './BiomeRegistry';
export class BiomeMaterials {
  static color(id: BiomeId): THREE.Color { return new THREE.Color(BIOMES[id].color); }
}
