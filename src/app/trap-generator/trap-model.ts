import { applyEach, max, min, required, schema, validate } from "@angular/forms/signals";


export interface TrapRequest {
    title:string,
    patternsCount:number,
    measuresCount:number,
    beatsCount:number,
    snare:string,
    polyrhythms:string,
    noMelody:boolean,
    notesProbabilities:TrapSimpleNoteRequest[],
    fragmentBases:TrapBaseFragmentRequest[],
    fragmentMelodies:TrapMelodyFragmentRequest[],
    lockedBases:TrapLockedFragment[],
    lockedMelodies:TrapLockedFragment[],

}
export interface TrapSimpleNoteRequest {
    id: string,
    probability: number,
}
export interface TrapBaseFragmentRequest {    
    id : number
    probability: number,
}
export interface TrapMelodyFragmentRequest {
    id: number,
    probability: number,
}
export const initialTrapData: TrapRequest = 
{
  "fragmentBases": [
    {
      "id" : 2,
      "probability": 2
    },
    {
      "id" : 3,
      "probability": 2
    },
    {
      "id" : 7,
      "probability": 1
    }
  ],
  "fragmentMelodies": [
    {
      "id": 1,
      "probability": 1
    },
    {
      "id": 2,
      "probability": 1
    },
    {
      "id": 3,
      "probability": 1
    },
    {
      "id": 4,
      "probability": 1
    }
  ],
  "notesProbabilities": [
    {
      "id": "39",
      "probability": 1
    },
    {
      "id": "51",
      "probability": 1
    },
    {
      "id": "42",
      "probability": 1
    }
  ],
  "beatsCount": 4,
  "measuresCount": 2,
  "patternsCount": 16,
  "title": "fills",
  "snare": "HalfTime",
  "polyrhythms": "TwoToThree",
  "noMelody": false,
  "lockedBases": [
    {
      id:1,
      beat :1
    }
  ],
  "lockedMelodies": [
    
  ]
}
export const initialTrapInstrumentData: TrapSimpleNoteRequest = {
    id: "39",
    probability: 1,
}

export interface TrapLockedFragment {
  id:number,
  beat:number,  
}

export const requestSchema = schema<TrapRequest>(rootPath => {
  required(rootPath.title, { message: 'Title is required' });
  applyEach(rootPath.notesProbabilities, instrumentsSchema);  
  applyEach(rootPath.fragmentBases, basesSchema);  
  applyEach(rootPath.fragmentMelodies, melodiesSchema);  
  min(rootPath.measuresCount, 1, { message: 'Measures count must be greater than 0' });
  min(rootPath.beatsCount, 1, { message: 'Beats count must be greater than 0' });
  max(rootPath.beatsCount, 100, { message: 'Beats count must be less then 100' });
  validate(rootPath.notesProbabilities, ({ value })  => {
    return value.length >0 ? null : {kind: 'noInstruments',
          message: 'You must choose at least one instrument.'}});
  applyEach(rootPath.lockedBases, (base)=>{
    validate(base.beat, ({ value , valueOf }) => {
      if(value() <= (valueOf(rootPath.beatsCount) * valueOf(rootPath.measuresCount)) && value()>0){
        return null;
      }
      return {
          kind: 'WrongBeat',
          message: 'Beat must be greater than 0 and less than beats count multiply measures in partition count'}});
    });
      applyEach(rootPath.lockedMelodies, (melody)=>{
    validate(melody.beat, ({ value , valueOf }) => {
      if(value() <= (valueOf(rootPath.beatsCount) * valueOf(rootPath.measuresCount)) && value()>0){
        return null;
      }
      return {
          kind: 'WrongBeat',
          message: 'Beat must be greater than 0 and less than beats count multiply measures in partition count'}});
    });
  });        


const instrumentsSchema = schema<TrapSimpleNoteRequest>((path) => {
  min(path.probability, 0, { message: 'Probability must be greater than 0' });
  max(path.probability, 40, { message: 'Probability must be less then 40' });
});
const basesSchema = schema<TrapBaseFragmentRequest>((path) => {
  min(path.probability, 0, { message: 'Probability must be greater than 0' });
  max(path.probability, 40, { message: 'Probability must be less then 40' });
});
const melodiesSchema = schema<TrapMelodyFragmentRequest>((path) => {
  min(path.probability, 0, { message: 'Probability must be greater than 0' });
  max(path.probability, 40, { message: 'Probability must be less then 40' });
});