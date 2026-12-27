// Core
import { NgModule } from '@angular/core';

// App specific
import { FooterComponent } from './footer.component';
import { LabelsModule } from '../labels/labels.module';

@NgModule({
  imports: [
    LabelsModule
  ],
  declarations: [
    FooterComponent
  ],
  exports: [
    FooterComponent
  ],
})

export class FooterModule {
}
