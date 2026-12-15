import * as THREE from 'three';
export class RiverGenerator {
  create(seed:number, originX:number, originZ:number):THREE.Line {
    const points:THREE.Vector3[]=[];let s=seed>>>0;const rand=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
    let x=originX-450,z=originZ-450;
    for(let i=0;i<36;i++){points.push(new THREE.Vector3(x,-1.5,z));x+=18+(rand()-.5)*15;z+=24+(rand()-.5)*25;}
    return new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:0x3c91aa}));
  }
}
