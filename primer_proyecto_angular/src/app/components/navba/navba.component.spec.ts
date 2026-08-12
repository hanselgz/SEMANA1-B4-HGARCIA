import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Navba } from './navba.component';

describe('Navba', () => {
  let component: Navba;
  let fixture: ComponentFixture<Navba>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Navba],
    }).compileComponents();

    fixture = TestBed.createComponent(Navba);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
