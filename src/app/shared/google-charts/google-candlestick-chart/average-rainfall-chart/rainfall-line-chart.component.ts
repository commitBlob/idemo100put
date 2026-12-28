// Core
import { Component, ChangeDetectionStrategy } from '@angular/core';

// App specific
import { LocalisedChartDirective } from '../../localised-chart';

declare const google: any;

@Component({
  selector: 'app-rainfall-chart',
  templateUrl: './rainfall-line-chart.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class RainfallLineChartComponent extends LocalisedChartDirective {

  drawChart() {
    const data = new google.visualization.arrayToDataTable([
      [this.label('chart.month'), this.label('chart.rainfall.series')],
      [this.label('month.jan'), {v: 95, f: '95mm'}],
      [this.label('month.feb'), {v: 89, f: '89mm'}],
      [this.label('month.mar'), {v: 97, f: '97mm'}],
      [this.label('month.apr'), {v: 90, f: '90mm'}],
      [this.label('month.may'), {v: 76, f: '76mm'}],
      [this.label('month.jun'), {v: 48, f: '48mm'}],
      [this.label('month.jul'), {v: 24, f: '24mm'}],
      [this.label('month.aug'), {v: 58, f: '58mm'}],
      [this.label('month.sep'), {v: 78, f: '78mm'}],
      [this.label('month.oct'), {v: 110, f: '110mm'}],
      [this.label('month.nov'), {v: 142, f: '142mm'}],
      [this.label('month.dec'), {v: 125, f: '125mm'}],
    ]);

    const options = {
      title: this.label('chart.rainfall.title'),
      legend: 'none',
      hAxis: {
        title: this.label('chart.month'),
      },
      vAxis: {
        title: this.label('chart.rainfall.axis'),
      },
      pointSize: 4,
    };

    const chart = new google.visualization.LineChart(document.getElementById('rainfall-line-chart'));

    chart.draw(data, options);
  }
}
