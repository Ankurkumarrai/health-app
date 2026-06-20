import { Component } from '@angular/core';

@Component({
  selector: 'app-partner-with-us',
  standalone: true,
  imports: [],
  templateUrl: './partner-with-us.html',
  styleUrl: './partner-with-us.scss'
})
export class PartnerWithUs {
  benefits = [
    'Industry-Focused Expertise',
    'Scalable Healthcare Solutions',
    'End-to-End Digital Transformation',
    'Dedicated Implementation Support',
    'Secure & Compliant Infrastructure',
    'Future-Ready Technology Platform',
    'Long-Term Strategic Collaboration'
  ];

  designedFor = [
    'Hospitals',
    'Multi-Speciality Healthcare Groups',
    'Diagnostic Chains',
    'Pharmacy Networks',
    'Emergency Service Providers',
    'Government Healthcare Programs',
    'Healthcare Startups'
  ];
}