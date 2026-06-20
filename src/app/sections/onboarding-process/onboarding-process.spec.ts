import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnboardingProcess } from './onboarding-process';

describe('OnboardingProcess', () => {
  let component: OnboardingProcess;
  let fixture: ComponentFixture<OnboardingProcess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnboardingProcess],
    }).compileComponents();

    fixture = TestBed.createComponent(OnboardingProcess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
