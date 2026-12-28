// Core
import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';

// Models
import { PricelistModel } from './pricelist.interface';

@Component({
  selector: 'app-pricelist',
  templateUrl: './pricelist.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class PricelistComponent implements OnInit {

  @Input()
  apartmentName: string;

  priceList: PricelistModel[] = [
    {
      apartmentShortName: 'lavanda',
      monthlyPrice: {
        jan: 90,
        feb: 90,
        mar: 90,
        apr: 100,
        may: 150,
        jun: 150,
        jul: 170,
        aug: 170,
        sep: 150,
        oct: 150,
        nov: 90,
        dec: 90
      }
    },
    {
      apartmentShortName: 'old-port',
      monthlyPrice: {
        jan: 90,
        feb: 90,
        mar: 90,
        apr: 100,
        may: 150,
        jun: 150,
        jul: 170,
        aug: 170,
        sep: 150,
        oct: 150,
        nov: 90,
        dec: 90
      }
    },
    {
      apartmentShortName: 'old-town',
      monthlyPrice: {
        jan: 80,
        feb: 80,
        mar: 80,
        apr: 100,
        may: 135,
        jun: 135,
        jul: 150,
        aug: 150,
        sep: 135,
        oct: 135,
        nov: 80,
        dec: 80
      }
    },
    {
      apartmentShortName: 'love-and-hope',
      monthlyPrice: {
        jan: 110,
        feb: 110,
        mar: 110,
        apr: 140,
        may: 180,
        jun: 180,
        jul: 200,
        aug: 200,
        sep: 180,
        oct: 180,
        nov: 110,
        dec: 110
      }
    }
  ];
  tempPricelist: any;

  constructor() {
  }

  ngOnInit(): void {
    this.getPriceList(this.apartmentName);
  }

  getPriceList(apartmentName: string): void {
    const pricelistObject = this.priceList.find(prices => prices.apartmentShortName === apartmentName);
    this.tempPricelist = pricelistObject.monthlyPrice;
  }

  generateArray(obj) {
    return Object.keys(obj).map((key) => ({key, value: obj[key]}));
  }
}
