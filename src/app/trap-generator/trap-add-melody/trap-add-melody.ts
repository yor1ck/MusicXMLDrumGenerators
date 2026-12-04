import { Component, output } from '@angular/core';
import { TrapFragment } from '../trap-fragments-model';

@Component({
  imports: [],
  selector: 'app-trap-add-melody',
  styleUrl: './trap-add-melody.css',
  templateUrl: './trap-add-melody.html',
})
export class TrapAddMelody {
  
  close = output<void>();
  melodySelected = output<number>();
  melodies : TrapFragment[]=[];
  onImageClick(id:number) {
  this.melodySelected.emit(id);
}
  onCancel() {  
      this.close.emit();
  };
  constructor(){
    for(let i=1;i<23;i++){
      const trapMelodyFragment:TrapFragment = {
        id :i,
        image : `images/trap/melodies/${i}.png`
      }
      this.melodies.push(trapMelodyFragment)
    }
  }
}