import { Component } from '@angular/core';

@Component({
  selector: 'app-ecosystem',
  standalone: true,
  imports: [],
  templateUrl: './ecosystem.html',
  styleUrl: './ecosystem.scss'
})
export class Ecosystem {
  ecosystemFeatures = [
    'AI-Powered Healthcare Operations',
    'Real-Time Emergency Coordination',
    'Integrated Hospital, Laboratory & Pharmacy Systems',
    'Telemedicine & Remote Care Services',
    'Advanced Analytics & Actionable Insights',
    'Secure, Scalable & Future-Ready Infrastructure'
  ];

  businessBenefits = [
    'Streamlined Operations & Improved Efficiency',
    'Reduced Costs & Administrative Burden',
    'Enhanced Patient Experience & Engagement',
    'Faster Healthcare Delivery & Response Times',
    'Smarter, Data-Driven Decision Making',
    'Sustainable Growth & Long-Term Scalability'
  ];
}