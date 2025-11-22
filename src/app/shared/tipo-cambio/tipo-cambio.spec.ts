import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TipoCambio } from './tipo-cambio';

describe('TipoCambio', () => {
  let component: TipoCambio;
  let fixture: ComponentFixture<TipoCambio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TipoCambio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TipoCambio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
