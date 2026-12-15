export class MobileControls {
  constructor(){const controls=document.querySelector<HTMLElement>('#touch-controls');if(controls&&('ontouchstart'in window))controls.style.display='flex';}
}
