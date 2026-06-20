import { Component } from '@angular/core';
import { HeroComponent } from '../../sections/hero/hero';
import { WhoWeAre } from '../../sections/who-we-are/who-we-are';
import { Deliver } from '../../sections/deliver/deliver';
import { IndustryImpact } from '../../sections/industry-impact/industry-impact';
import { ValuesCulture } from '../../sections/values-culture/values-culture';
import { PartnerWithUs } from '../../sections/partner-with-us/partner-with-us';
import { OnboardingProcess } from '../../sections/onboarding-process/onboarding-process';
import { TrustSection } from '../../sections/trust-section/trust-section';
import { FinalCta } from '../../sections/final-cta/final-cta';





@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    WhoWeAre,
    Deliver,
    IndustryImpact,
    ValuesCulture,
    PartnerWithUs,
    OnboardingProcess,
    TrustSection,
    FinalCta
  ],
  templateUrl: './home.html'
})
export class HomeComponent {}