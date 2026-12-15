import * as THREE from 'three';
export class CloudSystem {
  private cloud:THREE.Mesh;
  constructor(scene:THREE.Scene){
    const geometry=new THREE.PlaneGeometry(12_000,12_000);
    const material=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.10,depthWrite:false,side:THREE.DoubleSide});
    this.cloud=new THREE.Mesh(geometry,material);this.cloud.rotation.x=-Math.PI/2;this.cloud.position.y=1_600;scene.add(this.cloud);
  }
  update(dt:number):void{this.cloud.position.x+=dt*2.2;if(this.cloud.position.x>6_000)this.cloud.position.x=-6_000;}
  dispose(scene:THREE.Scene):void{scene.remove(this.cloud);this.cloud.geometry.dispose();(this.cloud.material as THREE.Material).dispose();}
}
