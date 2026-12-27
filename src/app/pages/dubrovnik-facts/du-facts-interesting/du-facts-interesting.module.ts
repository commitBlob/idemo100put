// Core
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { DuFactsInterestingComponent } from './du-facts-interesting.component';
import { LabelsModule } from '../../../shared/labels/labels.module';

@NgModule({
  imports: [
    LabelsModule,
    CommonModule
  ],
  declarations: [
    DuFactsInterestingComponent
  ],
  exports: [
    DuFactsInterestingComponent
  ]
})
export class DuFactsInterestingModule{
}
