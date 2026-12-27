// Core
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

// App specific
import { CroatiaFactsMoneyComponent } from './croatia-facts-money.component';
import { LabelsModule } from '../../../shared/labels/labels.module';

@NgModule({
  imports: [
    LabelsModule,
    CommonModule,
  ],
  declarations: [
    CroatiaFactsMoneyComponent
  ],
  exports: [
    CroatiaFactsMoneyComponent
  ]
})
export class CroatiaFactsMoneyModule {
}
