// Core
import { Component, ChangeDetectionStrategy } from '@angular/core';

// App specific
import { LocalisedChartDirective } from '../../localised-chart';

declare const google: any;


@Component({
  selector: 'app-line-chart',
  templateUrl: './google-line-chart.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class GoogleLineChartComponent extends LocalisedChartDirective {

  drawChart() {

    const data = new google.visualization.arrayToDataTable([
      [this.label('chart.month'), this.label('chart.temperature.low'), this.label('chart.temperature.high')],
      [this.label('month.jan'), {v: 6.5, f: '6.5°C'}, {v: 12.2, f: '12.2°C'}],
      [this.label('month.feb'), {v: 6.4, f: '6.4°C'}, {v: 12.3, f: '12.3°C'}],
      [this.label('month.mar'), {v: 8.5, f: '8.5°C'}, {v: 14.4, f: '14.4°C'}],
      [this.label('month.apr'), {v: 10.9, f: '10.9°C'}, {v: 16.9, f: '16.9°C'}],
      [this.label('month.may'), {v: 15.2, f: '15.2°C'}, {v: 21.2, f: '21.2°C'}],
      [this.label('month.jun'), {v: 18.8, f: '18.8°C'}, {v: 25.2, f: '25.2°C'}],
      [this.label('month.jul'), {v: 21.5, f: '21.5°C'}, {v: 28.3, f: '28.3°C'}],
      [this.label('month.aug'), {v: 21.7, f: '21.7°C'}, {v: 28.8, f: '28.8°C'}],
      [this.label('month.sep'), {v: 18.7, f: '18.7°C'}, {v: 25.2, f: '25.2°C'}],
      [this.label('month.oct'), {v: 15.2, f: '15.2°C'}, {v: 21.2, f: '21.2°C'}],
      [this.label('month.nov'), {v: 10.8, f: '10.8°C'}, {v: 16.6, f: '16.6°C'}],
      [this.label('month.dec'), {v: 6.5, f: '6.5°C'}, {v: 12.2, f: '12.2°C'}],
    ]);

    const options = {
      title: this.label('chart.temperature.title'),
      legend: 'none',
      hAxis: {
        title: this.label('chart.month'),
      },
      vAxis: {
        title: this.label('chart.temperature.axis'),
      },
      pointSize: 4,
    };

    const chart = new google.visualization.LineChart(document.getElementById('line-chart'));

    chart.draw(data, options);
  }
}
