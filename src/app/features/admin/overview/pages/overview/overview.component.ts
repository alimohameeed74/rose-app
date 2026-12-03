import { Router } from '@angular/router';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css'],
})
export class OverviewComponent implements OnInit {
  private router = inject(Router);
  constructor() {}

  ngOnInit() {}

  goTo(path: string) {
    this.router.navigate([`/admin/${path}`]);
  }
}
