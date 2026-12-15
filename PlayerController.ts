import * as THREE from 'three';
import { PhysicsController } from './PhysicsController';
export class PlayerController {
  private keys=new Set<string>();private touch=new Set<string>();private speed=110;
  constructor(private camera:THREE.PerspectiveCamera,private physics:PhysicsController,private element:HTMLElement){
    window.addEventListener('keydown',this.keyDown);window.addEventListener('keyup',this.keyUp);window.addEventListener('pointerup',this.clearTouch);window.addEventListener('pointercancel',this.clearTouch);
    document.querySelectorAll<HTMLButtonElement>('[data-move]').forEach(button=>{
      const move=button.dataset.move??'';button.addEventListener('pointerdown',e=>{e.preventDefault();this.touch.add(move);});
      button.addEventListener('pointerup',()=>this.touch.delete(move));button.addEventListener('pointerleave',()=>this.touch.delete(move));
    });
  }
  private keyDown=(e:KeyboardEvent)=>{this.keys.add(e.code);if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();};
  private keyUp=(e:KeyboardEvent)=>{this.keys.delete(e.code);};
  private clearTouch=()=>{this.touch.clear();};
  update(dt:number):void{
    const forward=Number(this.keys.has('KeyW')||this.keys.has('ArrowUp')||this.touch.has('forward'))-Number(this.keys.has('KeyS')||this.keys.has('ArrowDown')||this.touch.has('back'));
    const side=Number(this.keys.has('KeyD')||this.keys.has('ArrowRight')||this.touch.has('right'))-Number(this.keys.has('KeyA')||this.keys.has('ArrowLeft')||this.touch.has('left'));
    const sprint=this.keys.has('ShiftLeft')||this.touch.has('sprint');
    const amount=this.speed*(sprint?1.7:1)*dt;
    const direction=new THREE.Vector3(side,0,-forward).normalize().applyQuaternion(this.camera.quaternion);direction.y=0;if(direction.lengthSq()>0)direction.normalize();
    this.camera.position.addScaledVector(direction,amount);
    this.camera.position.y=this.physics.step(this.camera.position.x,this.camera.position.z,this.camera.position.y,dt);
  }
  dispose():void{window.removeEventListener('keydown',this.keyDown);window.removeEventListener('keyup',this.keyUp);window.removeEventListener('pointerup',this.clearTouch);window.removeEventListener('pointercancel',this.clearTouch);}
}
