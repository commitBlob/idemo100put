// Core
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

// App specific
import { PageNotFoundComponent } from './page-not-found.component';
import { LabelsModule } from '../../shared/labels/labels.module';

@NgModule({
  imports: [
    LabelsModule,
    CommonModule
  ],
  declarations: [
    PageNotFoundComponent
  ],
  exports: [
    PageNotFoundComponent
  ]
})
export class PageNotFoundModule {
}
