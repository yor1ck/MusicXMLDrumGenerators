import { Component, output, signal } from '@angular/core';
import { initialTrapData, initialTrapInstrumentData, requestSchema, TrapBaseFragmentRequest, TrapLockedFragment, TrapMelodyFragmentRequest, TrapRequest } from '../trap-model';
import { form, FormField } from '@angular/forms/signals';
import { TrapAddBase } from "../trap-add-base/trap-add-base";
import { TrapFragment } from '../trap-fragments-model';
import { TrapAddMelody } from '../trap-add-melody/trap-add-melody';

@Component({
  imports: [FormField, TrapAddBase, TrapAddMelody],
  selector: 'app-trap-form',
  styleUrl: './trap-form.css',
  templateUrl: './trap-form.html',
})
export class TrapForm {
  isAddingBase:boolean = false;
  isAddingMelody:boolean = false;
  isAddingLockedBase:boolean = false;
  isAddingLockedMelody:boolean = false;
  trapGeneratorModel = signal<TrapRequest>(initialTrapData);
  trapGeneratorForm = form(this.trapGeneratorModel,requestSchema);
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
  let base :TrapBaseFragmentRequest = { id : fragmentId, probability : 1};
  if(this.trapGeneratorModel().fragmentBases.some(b=>b.id===fragmentId))  {
    this.isAddingBase = false;
  }
  else{
  this.trapGeneratorModel.update(preset => ({
      ...preset , fragmentBases : [...preset.fragmentBases,base]}));
  this.isAddingBase = false;
  }
}
onRemoveBaseFragment(fragmentId:number){
  if(this.trapGeneratorModel().fragmentBases.some(b=>b.id===fragmentId)){
      this.trapGeneratorModel.update(preset => ({
      ...preset , fragmentBases : preset.fragmentBases.filter((b) => b.id !== fragmentId)}));
  }
}
onAddMelodyFragment(fragmentId:number){
  let melody :TrapMelodyFragmentRequest = { id : fragmentId, probability : 1};
  if(this.trapGeneratorModel().fragmentMelodies.some(b=>b.id===fragmentId))  {
    this.isAddingMelody = false;
  }
  else{
  this.trapGeneratorModel.update(preset => ({
      ...preset , fragmentMelodies : [...preset.fragmentMelodies,melody]}));
  this.isAddingMelody = false;
  }
}
onRemoveMelodyFragment(fragmentId:number){
  if(this.trapGeneratorModel().fragmentMelodies.some(m=>m.id===fragmentId)){
      this.trapGeneratorModel.update(preset => ({
      ...preset , fragmentMelodies : preset.fragmentMelodies.filter((m) => m.id !== fragmentId)}));
  }
}
onAddLockedBaseFragment(fragmentId:number){
  let base :TrapLockedFragment = { id : fragmentId, beat : 1};
  this.trapGeneratorModel.update(preset => ({
      ...preset , lockedBases : [...preset.lockedBases,base]}));
  this.isAddingLockedBase = false;  
}
onRemoveLockedBaseFragment(beat:number,id:number){
  if(this.trapGeneratorModel().lockedBases.some(b=>b.beat===beat && b.id === id)){
      this.trapGeneratorModel.update(preset => ({
      ...preset , lockedBases : preset.lockedBases.filter((b) => b.beat !== beat || b.id !== id)}));
  }
}
onAddLockedMelodyFragment(fragmentId:number){
  let melody :TrapLockedFragment = { id : fragmentId, beat : 1};
  this.trapGeneratorModel.update(preset => ({
      ...preset , lockedMelodies : [...preset.lockedMelodies,melody]}));
  this.isAddingLockedMelody = false;  
}
onRemoveLockedMelodyFragment(beat:number,id:number){
  if(this.trapGeneratorModel().lockedMelodies.some(m=>m.beat===beat && m.id === id)){
      this.trapGeneratorModel.update(preset => ({
      ...preset , lockedMelodies : preset.lockedMelodies.filter((m) => m.beat !== beat || m.id !== id)}));
  }
}
onOpenAddBase(){
  this.isAddingBase = true;
}
onCloseAddBase(){
  this.isAddingBase = false;
}
onOpenAddMelody(){
  this.isAddingMelody = true;
}
onCloseAddMelody(){
  this.isAddingMelody = false;
}
onOpenAddLockedBase(){
  this.isAddingLockedBase = true;
}
onCloseAddLockedBase(){
  this.isAddingLockedBase = false;
}
onOpenAddLockedMelody(){
  this.isAddingLockedMelody = true;
}
onCloseAddLockedMelody(){
  this.isAddingLockedMelody = false;
}
}