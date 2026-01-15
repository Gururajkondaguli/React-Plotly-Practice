import React from 'react';
import Plot from 'react-plotly.js';

export default function MultiTraceLineChart() {
  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center' }}>Multi-Trace Line Chart (Lines + Markers)</h2>

      <Plot
        data={[
          {
            x: [
              'Jan','Feb','Mar','Apr','May','Jun',
              'Jul','Aug','Sep','Oct','Nov','Dec'
            ],
            y: [0, 0, 0, 2.70, 6.94, 5.83, 1.31, 8.53, 4.45, 3.38, 0, 0],
            type: 'scatter',
            mode: 'lines+markers',
            name: 'Total',
            line: { color: 'blue', width: 3 },
            marker: { size: 8 },
          },
          {
            x: [
              'Jan','Feb','Mar','Apr','May','Jun',
              'Jul','Aug','Sep','Oct','Nov','Dec'
            ],
            y: [0, 0, 0, 0.25, 0.48, 0.47, 0.34, 0, 0.43, 0.21, 0.31, 0],
            type: 'scatter',
            mode: 'lines+markers',
            name: 'OST',
            line: { color: 'green', dash: 'dot', width: 2 },
            marker: { size: 8 },
          },
        ]}
        layout={{
          title: 'Example Multi-Trace Line Chart (Jan–Dec)',
          xaxis: { title: 'Month' },
          yaxis: { title: 'Freight (₹ cr)' },
          legend: { orientation: 'h', x: 0.5, xanchor: 'center', y: -0.2 },
          margin: { t: 50, l: 50, r: 30, b: 50 },
        }}
        style={{ width: '100%', height: '500px' }}
      />
    </div>
  );
}
