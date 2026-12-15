import * as THREE from 'three';
import { TreeGenerator } from './TreeGenerator';
import { GrassGenerator } from './GrassGenerator';
import { VegetationLOD } from './VegetationLOD';
import { TerrainGenerator } from '../terrain/TerrainGenerator';
export class VegetationManager {
  private group = new THREE.Group();
  private treeGenerator = new TreeGenerator();
  private grassGenerator = new GrassGenerator();
  constructor(private scene: THREE.Scene, private density: number, private terrain: TerrainGenerator) { scene.add(this.group); }
  rebuild(seed: number): void {
    this.clear();
    const trees = Math.floor(350*this.density);
    if(trees>0) this.group.add(this.treeGenerator.create(seed,trees,850,(x,z)=>this.terrain.heightAt(x,z)));
    const grass = Math.floor(900*this.density);
    if(grass>0) this.group.add(this.grassGenerator.create(grass,900,seed+17,(x,z)=>this.terrain.heightAt(x,z)));
  }
  updateDistance(distance:number):void { this.group.visible=VegetationLOD.density(distance,this.density)>.01; }
  clear():void { for(const child of [...this.group.children]) { this.group.remove(child); if(child instanceof THREE.InstancedMesh){child.geometry.dispose();(child.material as THREE.Material).dispose();} } }
  dispose():void { this.clear();this.scene.remove(this.group); }
}
