import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ButtonDirective } from 'primeng/button';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css'],
  imports: [ButtonDirective],
})
export class NotFoundComponent implements OnInit {
  private loc = inject(Location);
  constructor() {}

  ngOnInit() {}

  back() {
    this.loc.back();
  }
}
