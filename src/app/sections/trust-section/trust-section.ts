import { Component } from '@angular/core';

@Component({
  selector: 'app-trust-section',
  standalone: true,
  imports: [],
  templateUrl: './trust-section.html',
  styleUrl: './trust-section.scss'
})
export class TrustSection {
  trustItems = [
    {
      icon: '🏥',
      title: 'Healthcare Providers'
    },
    {
      icon: '🧪',
      title: 'Diagnostic Networks'
    },
    {
      icon: '🚑',
      title: 'Emergency Response Teams'
    },
    {
      icon: '💊',
      title: 'Pharmacy Chains'
    },
    {
      icon: '💡',
      title: 'Healthcare Innovators'
    }
  ];
}