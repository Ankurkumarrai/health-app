import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent {
  showForm = false;
  formType = '';

  openForm(type: string) {
    this.formType = type;
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
  }
}