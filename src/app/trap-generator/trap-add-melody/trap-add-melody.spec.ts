import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrapAddMelody } from './trap-add-melody';

describe('TrapAddMelody', () => {
  let component: TrapAddMelody;
  let fixture: ComponentFixture<TrapAddMelody>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrapAddMelody],
    }).compileComponents();

    fixture = TestBed.createComponent(TrapAddMelody);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
