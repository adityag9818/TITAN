import * as THREE from 'three';
export class DayNightCycle {
  timeOfDay=9;
  constructor(private sun:THREE.DirectionalLight,private scene:THREE.Scene){}
  update(dt:number):void{
    this.timeOfDay=(this.timeOfDay+dt*.025)%24;
    const angle=(this.timeOfDay/24)*Math.PI*2-Math.PI/2;
    this.sun.position.set(Math.cos(angle)*700,Math.sin(angle)*900,350);
    const daylight=THREE.MathUtils.clamp(Math.sin(angle)*.8+.25,.08,1);
    this.sun.intensity=daylight*2.1;
    const sky=new THREE.Color().setHSL(.55,.24,.12+daylight*.42);
    this.scene.background=sky; if(this.scene.fog instanceof THREE.FogExp2)this.scene.fog.color.copy(sky);
  }
}
