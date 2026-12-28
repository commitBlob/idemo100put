// Core
import { Component, ChangeDetectionStrategy } from '@angular/core';

// App specific
import { LocalisedChartDirective } from '../localised-chart';

declare const google: any;

@Component({
  selector: 'app-column-chart',
  templateUrl: './google-column.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class GoogleColumnComponent extends LocalisedChartDirective {

  drawChart() {

    const data = new google.visualization.arrayToDataTable([
      [this.label('chart.month'), this.label('chart.visitors.axis'), { role: 'style' }],
        [{v: this.label('month.jan')}, {v: 1, f: this.label('chart.level.1')}, '#34aadc'],
        [{v: this.label('month.feb')}, {v: 1, f: this.label('chart.level.1')}, '#34aadc'],
        [{v: this.label('month.mar')}, {v: 1, f: this.label('chart.level.1')}, '#34aadc'],
        [{v: this.label('month.apr')}, {v: 2, f: this.label('chart.level.2')}, '#4cd964'],
        [{v: this.label('month.may')}, {v: 3, f: this.label('chart.level.3')}, '#fc0'],
        [{v: this.label('month.jun')}, {v: 4, f: this.label('chart.level.4')}, '#ff3b30'],
        [{v: this.label('month.jul')}, {v: 4, f: this.label('chart.level.4')}, '#ff3b30'],
        [{v: this.label('month.aug')}, {v: 4, f: this.label('chart.level.4')}, '#ff3b30'],
        [{v: this.label('month.sep')}, {v: 3, f: this.label('chart.level.3')}, '#fc0'],
        [{v: this.label('month.oct')}, {v: 2, f: this.label('chart.level.2')}, '#4cd964'],
        [{v: this.label('month.nov')}, {v: 1, f: this.label('chart.level.1')}, '#34aadc'],
        [{v: this.label('month.dec')}, {v: 2, f: this.label('chart.level.2')}, '#4cd964'],
    ]);

    const options = {
      title: this.label('chart.visitors.title'),
      hAxis: {
        title: this.label('chart.month'),

      },
      vAxis: {
        title: this.label('chart.visitors.axis'),
        ticks: [
          {v: 0, f: this.label('chart.level.0')},
          {v: 1, f: this.label('chart.level.1')},
          {v: 2, f: this.label('chart.level.2')},
          {v: 3, f: this.label('chart.level.3')},
          {v: 4, f: this.label('chart.level.4')}]
      },
      legend: 'none'
    };

    const chart = new google.visualization.ColumnChart(document.getElementById('column-chart'));

    chart.draw(data, options);
  }
}
