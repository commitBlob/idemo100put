// Core
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';

// App specific
import { MaterialModule } from '../../materialModule';
import { PricelistComponent } from './pricelist.component';
import { LabelsModule } from '../labels/labels.module';

@NgModule({
  imports: [
    LabelsModule,
    CommonModule,
    FormsModule,
    MaterialModule,
  ],
  declarations: [
    PricelistComponent
  ],
  exports: [
    PricelistComponent
  ]
})
export class PricelistModule {
}
