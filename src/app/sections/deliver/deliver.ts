import { Component } from '@angular/core';

@Component({
  selector: 'app-deliver',
  standalone: true,
  imports: [],
  templateUrl: './deliver.html',
  styleUrl: './deliver.scss'
})
export class Deliver {
  deliverItems = [
    {
      icon: '✣',
      title: 'Connected Healthcare Infrastructure',
      description:
        'Connected healthcare infrastructure and networks.'
    },
    {
      icon: '🧠',
      title: 'AI-Driven Emergency Intelligence',
      description:
        'AI-driven emergency intelligence.'
    },
    {
      icon: '▦',
      title: 'Intelligent Hospital Operations',
      description:
        'Intelligent hospital operations in modern settings.'
    },
    {
      icon: '▯',
      title: 'Digital Patient Experiences',
      description:
        'Integrated and digital patient experiences.'
    },
    {
      icon: '▥',
      title: 'Healthcare Data & Analytics',
      description:
        'Integrates healthcare data and analytics.'
    },
    {
      icon: '◯',
      title: 'Scalable Healthcare Ecosystems',
      description:
        'Scalable healthcare ecosystems and growth.'
    }
  ];
}