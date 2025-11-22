import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteLookup } from './cliente-lookup';

describe('ClienteLookup', () => {
  let component: ClienteLookup;
  let fixture: ComponentFixture<ClienteLookup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienteLookup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClienteLookup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
