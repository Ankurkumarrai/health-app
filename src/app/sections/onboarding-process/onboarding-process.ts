import { Component } from '@angular/core';

@Component({
  selector: 'app-onboarding-process',
  standalone: true,
  imports: [],
  templateUrl: './onboarding-process.html',
  styleUrl: './onboarding-process.scss'
})
export class OnboardingProcess {
  steps = [
    {
      number: '01',
      title: 'Discovery & Consultation',
      description: "Understanding your organization's goals, challenges, and operational requirements."
    },
    {
      number: '02',
      title: 'Solution Planning',
      description: 'Designing a customized implementation strategy aligned with your healthcare workflows.'
    },
    {
      number: '03',
      title: 'Platform Configuration',
      description: 'Setting up modules, integrations, and system requirements.'
    },
    {
      number: '04',
      title: 'Training & Enablement',
      description: 'Preparing healthcare teams through guided training programs.'
    },
    {
      number: '05',
      title: 'Go Live',
      description: 'Launching the platform with complete deployment support.'
    },
    {
      number: '06',
      title: 'Continuous Success',
      description: 'Ongoing optimization, support, upgrades, and performance monitoring.'
    }
  ];
}