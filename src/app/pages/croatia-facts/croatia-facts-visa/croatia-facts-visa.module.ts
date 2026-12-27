// Core
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

// App specific
import { CroatiaFactsVisaComponent } from './croatia-facts-visa.component';
import { LabelsModule } from '../../../shared/labels/labels.module';

@NgModule({
  imports: [
    LabelsModule,
    CommonModule,
  ],
  declarations: [
    CroatiaFactsVisaComponent
  ],
  exports: [
    CroatiaFactsVisaComponent
  ]
})
export class CroatiaFactsVisaModule {
}

