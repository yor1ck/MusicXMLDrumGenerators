import { Component, output, signal } from '@angular/core';
import { initialTrapData, initialTrapInstrumentData, TrapBaseFragmentRequest, TrapRequest } from '../trap-model';
import { form, FormField } from '@angular/forms/signals';
import { TrapAddBase } from "../trap-add-base/trap-add-base";
import { TrapFragment } from '../trap-fragments-model';

@Component({
  imports: [FormField, TrapAddBase],
  selector: 'app-trap-form',
  styleUrl: './trap-form.css',
  templateUrl: './trap-form.html',
})
export class TrapForm {
  isAddingBase:boolean = false;
  trapGeneratorModel = signal<TrapRequest>(initialTrapData);
  trapGeneratorForm = form(this.trapGeneratorModel);
  generatePreset =output<TrapRequest>();
  onSubmit() {
      if(!this.trapGeneratorForm().invalid()) {
      this.generatePreset.emit(this.trapGeneratorModel())   
      }
  }
  onReset() {
    this.trapGeneratorModel.set(structuredClone(initialTrapData));
    this.trapGeneratorForm().reset();
  }
   onAddInstrument() {
    this.trapGeneratorModel.update(preset => ({
      ...preset,
      notesProbabilities: [{ ...initialTrapInstrumentData }, ...preset.notesProbabilities ]
    }));
  }
   onRemoveInstrument(index: number) {
    this.trapGeneratorModel.update(preset => ({
      ...preset,
      notesProbabilities: preset.notesProbabilities.filter((_, i) => i !== index)
    }));
  }
onAddBaseFragment(fragmentId:number){
  let base :TrapBaseFragmentRequest = { baseId : fragmentId, probability : 1};
  console.log(base);
  if(this.trapGeneratorModel().fragmentBases.some(b=>b.baseId===fragmentId))  {
    this.isAddingBase = false;
  }
  else{
    console.log(base);
  this.trapGeneratorModel.update(preset => ({
      ...preset , fragmentBases : [...preset.fragmentBases,base]}));
      console.log(base);
  this.isAddingBase = false;
  }
}
onRemoveBaseFragment(fragmentId:number){
  if(this.trapGeneratorModel().fragmentBases.some(b=>b.baseId===fragmentId)){
      this.trapGeneratorModel.update(preset => ({
      ...preset , fragmentBases : preset.fragmentBases.filter((b) => b.baseId !== fragmentId)}));
  }
}
onOpenAddBase(){
  this.isAddingBase = true;
}
onCloseAddBase(){
  this.isAddingBase = false;
}}
