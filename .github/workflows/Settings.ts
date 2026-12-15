import type { GraphicsPreset } from '../core/Config';
export class Settings {
  constructor(onPreset:(preset:GraphicsPreset)=>void,onSeed:(seed:string)=>void){
    const graphics=document.querySelector<HTMLSelectElement>('#graphics');
    graphics?.addEventListener('change',()=>onPreset((graphics.value as GraphicsPreset)));
    document.querySelector<HTMLButtonElement>('#regenerate')?.addEventListener('click',()=>{
      const value=document.querySelector<HTMLInputElement>('#seed-input')?.value.trim();
      if(value)onSeed(value);
    });
  }
}
