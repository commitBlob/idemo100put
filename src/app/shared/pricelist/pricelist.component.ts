// Core
import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';

// App specific
import { findApartment, months } from '../apartments/apartments';

@Component({
  selector: 'app-pricelist',
  templateUrl: './pricelist.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class PricelistComponent implements OnInit {

  @Input()
  apartmentName: string;

  readonly months = months;
  prices: { [month: string]: number };

  ngOnInit(): void {
    this.prices = findApartment(this.apartmentName)?.prices;
  }
}
