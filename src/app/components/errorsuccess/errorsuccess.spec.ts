import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Errorsuccess } from './errorsuccess';

describe('Errorsuccess', () => {
  let component: Errorsuccess;
  let fixture: ComponentFixture<Errorsuccess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Errorsuccess],
    }).compileComponents();

    fixture = TestBed.createComponent(Errorsuccess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
