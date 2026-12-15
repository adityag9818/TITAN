export class MainMenu {
  constructor(){
    const toggle=(id:string)=>{const el=document.getElementById(id);if(el)el.hidden=!el.hidden;};
    document.getElementById('map-toggle')?.addEventListener('click',()=>toggle('map-panel'));
    document.getElementById('settings-toggle')?.addEventListener('click',()=>toggle('settings-panel'));
    document.querySelectorAll<HTMLButtonElement>('[data-close]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.close;if(id){const el=document.getElementById(id);if(el)el.hidden=true;}}));
    document.getElementById('pause-toggle')?.addEventListener('click',()=>{document.body.classList.toggle('paused');});
  }
}
