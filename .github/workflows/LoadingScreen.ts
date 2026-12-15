export class LoadingScreen {
  constructor(private status:HTMLElement|null){}
  set(message:string):void{if(this.status)this.status.textContent=message.toUpperCase();}
}
