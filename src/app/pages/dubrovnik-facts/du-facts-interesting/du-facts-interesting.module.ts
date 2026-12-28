// Core
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { DuFactsInterestingComponent } from './du-facts-interesting.component';
import { LabelsModule } from '../../../shared/labels/labels.module';
import { SwipeDirective } from '../../../shared/swipe/swipe.directive';

@NgModule({
  imports: [
    LabelsModule,
    CommonModule,
    SwipeDirective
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
