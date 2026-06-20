import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndustryImpact } from './industry-impact';

describe('IndustryImpact', () => {
  let component: IndustryImpact;
  let fixture: ComponentFixture<IndustryImpact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndustryImpact],
    }).compileComponents();

    fixture = TestBed.createComponent(IndustryImpact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
