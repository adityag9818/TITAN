import * as THREE from 'three';
export class TreeGenerator {
  readonly geometry = new THREE.ConeGeometry(1, 5, 5);
  readonly material = new THREE.MeshStandardMaterial({color:0x315b38,roughness:1});
  create(seed: number, count: number, area: number, heightAt: (x: number, z: number) => number = () => 0): THREE.InstancedMesh {
    const mesh = new THREE.InstancedMesh(this.geometry,this.material,count);
    let s = seed >>> 0; const rand = () => { s=(s*1664525+1013904223)>>>0; return s/4294967296; };
    const dummy = new THREE.Object3D();
    for(let i=0;i<count;i++){ const x=(rand()-.5)*area, z=(rand()-.5)*area; const scale=.65+rand()*1.1; dummy.position.set(x,heightAt(x,z)+2.5*scale,z); dummy.scale.set(scale,scale,scale); dummy.rotation.y=rand()*Math.PI*2; dummy.updateMatrix(); mesh.setMatrixAt(i,dummy.matrix); }
    mesh.instanceMatrix.needsUpdate=true; mesh.castShadow=false; return mesh;
  }
}
