import { Component } from '@angular/core';

@Component({
  selector: 'app-values-culture',
  standalone: true,
  imports: [],
  templateUrl: './values-culture.html',
  styleUrl: './values-culture.scss'
})
export class ValuesCulture {

  values = [
    {
      icon: '💡',
      title: 'Innovation',
      description:
        'Continuously exploring new technologies that improve healthcare delivery.'
    },
    {
      icon: '🛡️',
      title: 'Integrity',
      description:
        'Building solutions that healthcare providers can trust.'
    },
    {
      icon: '🤝',
      title: 'Collaboration',
      description:
        'Creating stronger outcomes through connected healthcare partnerships.'
    },
    {
      icon: '❤️',
      title: 'Compassion',
      description:
        'Designing technology with patients and healthcare professionals at the center.'
    },
    {
      icon: '⭐',
      title: 'Excellence',
      description:
        'Maintaining the highest standards across every solution we deliver.'
    },
    {
      icon: '📈',
      title: 'Continuous Growth',
      description:
        'Investing in innovation, learning, and long-term healthcare transformation.'
    }
  ];

}