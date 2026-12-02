import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrapAddBase } from './trap-add-base';

describe('TrapAddBase', () => {
  let component: TrapAddBase;
  let fixture: ComponentFixture<TrapAddBase>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrapAddBase],
    }).compileComponents();

    fixture = TestBed.createComponent(TrapAddBase);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
