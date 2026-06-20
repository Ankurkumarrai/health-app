import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class Services {
  achievements = [
    {
      icon: '🚑',
      title: 'Save Critical Time in Emergencies',
      description:
        'Enable instant emergency response through real-time ambulance tracking, hospital coordination, and AI-assisted alert systems.'
    },
    {
      icon: '🏥',
      title: 'Modernize Healthcare Operations',
      description:
        'Digitize hospital workflows, reduce manual processes, and improve efficiency across departments and systems.'
    },
    {
      icon: '🌍',
      title: 'Make Healthcare Accessible to Everyone',
      description:
        'Break geographical barriers through telemedicine, online consultations, and digital patient engagement tools.'
    },
    {
      icon: '🧪',
      title: 'Improve Diagnostic Speed & Accuracy',
      description:
        'Streamline laboratory processes for faster reporting and better clinical decision-making.'
    },
    {
      icon: '💊',
      title: 'Strengthen Medication & Supply Systems',
      description:
        'Ensure availability of medicines through smart inventory and pharmacy management systems.'
    },
    {
      icon: '🧠',
      title: 'Enable Intelligent Healthcare Decisions',
      description:
        'Use AI and data analytics to support doctors and administrators with real-time insights.'
    },
    {
      icon: '🔗',
      title: 'Build a Unified Healthcare Network',
      description:
        'Connect hospitals, labs, pharmacies, doctors, and patients into one secure and interoperable ecosystem.'
    }
  ];

  visionItems = [
    'Faster',
    'Smarter',
    'Fully Connected',
    'Patient-Centric',
    'Powered by AI'
  ];
}