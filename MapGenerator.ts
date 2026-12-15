import { TerrainGenerator } from '../terrain/TerrainGenerator';
import { BiomeGenerator } from '../biomes/BiomeGenerator';
import { BIOMES } from '../biomes/BiomeRegistry';
export class MapGenerator {
  constructor(private terrain:TerrainGenerator,private biomes:BiomeGenerator){}
  draw(canvas:HTMLCanvasElement,playerX:number,playerZ:number):void{
    const ctx=canvas.getContext('2d');if(!ctx)return;const n=64,image=ctx.createImageData(n,n);
    for(let z=0;z<n;z++)for(let x=0;x<n;x++){
      const wx=(x/n-.5)*200000,wz=(z/n-.5)*200000,h=this.terrain.heightAt(wx,wz);
      const biome=this.biomes.at(wx,wz,h),color=BIOMES[biome].color;
      const hex=color.slice(1),r=parseInt(hex.slice(0,2),16),g=parseInt(hex.slice(2,4),16),b=parseInt(hex.slice(4,6),16);
      const i=(z*n+x)*4;image.data[i]=r;image.data[i+1]=g;image.data[i+2]=b;image.data[i+3]=255;
    }
    const off=document.createElement('canvas');off.width=n;off.height=n;off.getContext('2d')?.putImageData(image,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.imageSmoothingEnabled=true;ctx.drawImage(off,0,0,canvas.width,canvas.height);
    const px=(playerX/200000+.5)*canvas.width,pz=(playerZ/200000+.5)*canvas.height;
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(px,pz,5,0,Math.PI*2);ctx.fill();
  }
}
