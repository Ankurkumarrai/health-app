import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  contactItems = [
    {
      icon: '📞',
      title: 'Emergency Helpline',
      description: '24/7 support for urgent medical situations and rapid response coordination.'
    },
    {
      icon: '📧',
      title: 'Email Support',
      description: 'Dedicated email assistance for inquiries, partnerships, and technical support.'
    },
    {
      icon: '📍',
      title: 'Locations & Maps',
      description: 'Find hospitals, healthcare centers, and operational offices quickly.'
    },
    {
      icon: '💬',
      title: 'Feedback & Queries',
      description: 'Share suggestions, complaints, and service improvement ideas.'
    }
  ];
}