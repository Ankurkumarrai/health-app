import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  expertise = [
    'Digital Health Infrastructure: Building robust, scalable, and secure health platforms.',
    'Telehealth & Remote Care Systems: Connecting patients and specialists instantly across any distance.',
    'Healthcare Analytics: Leveraging data insights to optimize clinical workflows and institutional efficiency.',
    'Ecosystem Integration: Harmonizing fragmented medical services into a unified, compliant network.'
  ];

  reasons = [
    'Boundaryless Approach: We design solutions that scale across regions, platforms, and traditional care limitations.',
    "Innovation-Driven DNA: We don't just adapt to the future of healthcare; we actively build it using the latest secure technologies.",
    'Uncompromising Quality & Compliance: Patient safety and data security are engineered into everything we create, meeting strict global regulatory standards.',
    'End-to-End Synergy: We support our partners from initial strategic consulting through deployment, maintenance, and optimization.'
  ];
}