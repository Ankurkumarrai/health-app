import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartnerWithUs } from './partner-with-us';

describe('PartnerWithUs', () => {
  let component: PartnerWithUs;
  let fixture: ComponentFixture<PartnerWithUs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartnerWithUs],
    }).compileComponents();

    fixture = TestBed.createComponent(PartnerWithUs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
