import { Component, output } from '@angular/core';
import { TrapFragment } from '../trap-fragments-model';

@Component({
  imports: [],
  selector: 'app-trap-add-base',
  styleUrl: './trap-add-base.css',
  templateUrl: './trap-add-base.html',
})
export class TrapAddBase {
  
  close = output<void>();
  baseSelected = output<number>();
  bases : TrapFragment[]=[];
  onImageClick(id:number) {
  this.baseSelected.emit(id);
}
  onCancel() {  
      this.close.emit();
  };
  constructor(){
    for(let i=1;i<13;i++){
      const trapBaseFragment:TrapFragment = {
        id :i,
        image : `images/trap/bases/${i}.png`
      }
      this.bases.push(trapBaseFragment)
    }
  }
}
