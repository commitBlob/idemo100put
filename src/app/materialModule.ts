// Core
import { NgModule } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule} from '@angular/material/dialog';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { enGB } from 'date-fns/locale/en-GB';
import { SiteDateAdapter, siteDateFormats } from './shared/date-adapter';

const modules = [
  MatInputModule,
  MatSelectModule,
  MatButtonModule,
  MatDialogModule,
  MatDatepickerModule
];

@NgModule({
  imports: [...modules],
  exports: [...modules],
  providers: [
    {provide: DateAdapter, useClass: SiteDateAdapter},
    {provide: MAT_DATE_FORMATS, useValue: siteDateFormats},
    {provide: MAT_DATE_LOCALE, useValue: enGB}
  ]
})
export class MaterialModule { }
