import React from 'react';
import Plot from 'react-plotly.js';

export default function LineCharts() {
  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center' }}>LineCharts</h2>

      <h1>Basic Line Chart </h1>
      <Plot
        data={[
          {
            x: [1, 2, 3, 4],
            y: [10, 15, 13, 17],
            type: 'scatter',
            mode: 'lines',
            name: 'Basic Line',
            line: { color: 'blue' },
          },
        ]}
        layout={{ title: 'Basic Line Chart' }}
      />

      {/* Line Chart with Markers */}

      <h1>Line Chart with Markers</h1>
      <Plot
        data={[
          {
            x: [1, 2, 3, 4],
            y: [10, 12, 15, 20],
            type: 'scatter',
            mode: 'markers',
            name: 'Markers Only',
            marker: { color: 'red', size: 10 },
          },
        ]}
        layout={{ title: 'Line Chart with Markers' }}
      />

      {/* Lines + Markers */}


      <h1>Lines + Markers</h1>
      <Plot
        data={[
          {
            x: [1, 2, 3, 4],
            y: [2, 6, 3, 8],
            type: 'scatter',
            mode: 'lines+markers',
            name: 'Lines + Markers',
            line: { color: 'green' },
            marker: { size: 8 },
          },
        ]}
        layout={{ title: 'Lines + Markers Chart' }}
      />

      {/* Styled Lines (Dash, Width) */}


      <h1>Styled Lines (Dash, Width) </h1>
      <Plot
        data={[
          {
            x: [1, 2, 3, 4],
            y: [5, 9, 7, 12],
            type: 'scatter',
            mode: 'lines',
            name: 'Dashed Line',
            line: { color: 'purple', dash: 'dash', width: 4 },
          },
          {
            x: [1, 2, 3, 4],
            y: [3, 6, 9, 11],
            type: 'scatter',
            mode: 'lines',
            name: 'Dotted Line',
            line: { color: 'orange', dash: 'dot', width: 2 },
          },
        ]}
        layout={{ title: 'Styled Lines (Dash & Width)' }}
      />

      {/* Area Chart (Filled Line) */}



      <h1>Area Chart (Filled Line)</h1>
      <Plot
        data={[
          {
            x: [1, 2, 3, 4],
            y: [10, 12, 15, 20],
            type: 'scatter',
            mode: 'lines',
            name: 'Area Chart',
            fill: 'tozeroy',
            line: { color: 'teal' },
          },
        ]}
        layout={{ title: 'Area Chart (Filled Line)' }}
      />
    </div>
  );
}
