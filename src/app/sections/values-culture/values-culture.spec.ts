import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValuesCulture } from './values-culture';

describe('ValuesCulture', () => {
  let component: ValuesCulture;
  let fixture: ComponentFixture<ValuesCulture>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValuesCulture],
    }).compileComponents();

    fixture = TestBed.createComponent(ValuesCulture);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
