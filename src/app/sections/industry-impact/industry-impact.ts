import { Component } from '@angular/core';

@Component({
  selector: 'app-industry-impact',
  standalone: true,
  imports: [],
  templateUrl: './industry-impact.html',
  styleUrl: './industry-impact.scss'
})
export class IndustryImpact {

  impacts = [
    {
      icon: '🏥',
      title: 'Hospital Digital Transformation'
    },
    {
      icon: '🚑',
      title: 'Emergency Response Innovation'
    },
    {
      icon: '🧪',
      title: 'Diagnostic & Laboratory Excellence'
    },
    {
      icon: '💊',
      title: 'Pharmacy Digitization'
    },
    {
      icon: '⚙️',
      title: 'Clinical Workflow Optimization'
    },
    {
      icon: '📊',
      title: 'Healthcare Intelligence & Analytics'
    }
  ];

}