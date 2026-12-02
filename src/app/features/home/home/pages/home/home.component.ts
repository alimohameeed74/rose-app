import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [RouterLink],
})
export class HomeComponent implements OnInit {
  benefits = signal([
    {
      icon: 'pi pi-truck',
      title: 'Free Shipping',
      description: 'On orders over $50',
    },
    {
      icon: 'pi pi-shield',
      title: 'Secure Payment',
      description: '100% protected checkout',
    },
    {
      icon: 'pi pi-refresh',
      title: 'Easy Returns',
      description: 'Hassle-free returns',
    },
    {
      icon: 'pi pi-question-circle',
      title: '24/7 Support',
      description: 'Here whenever you need us',
    },
  ]);
  constructor() {}

  ngOnInit() {}
}
