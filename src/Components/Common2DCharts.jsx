import React from 'react';
import Plot from 'react-plotly.js';

export default function Common2DCharts() {
  return (
    <div>
      {/* Scatter Plot (lines+markers) */}

      <h1> Common2DCharts</h1>
      <Plot
        data={[
          {
            x: [1, 2, 3, 4],
            y: [10, 15, 13, 17],
            mode: 'lines+markers',
            type: 'scatter',
            marker: { color: 'red' },
          },
        ]}
        layout={{ title: 'Scatter Plot (lines+markers)' }}
      />

      {/* Line Chart */}
      <Plot
        data={[
          {
            x: [1, 2, 3, 4],
            y: [10, 12, 15, 20],
            mode: 'lines',
            type: 'scatter',
            line: { color: 'blue' },
          },
        ]}
        layout={{ title: 'Line Chart' }}
      />

      {/* Bar Chart (Vertical) */}
      <Plot
        data={[
          { x: ['A', 'B', 'C'], y: [20, 14, 23], type: 'bar' },
        ]}
        layout={{ title: 'Vertical Bar Chart' }}
      />

      {/* Bar Chart (Horizontal) */}
      <Plot
        data={[
          { x: [20, 14, 23], y: ['A', 'B', 'C'], type: 'bar', orientation: 'h' },
        ]}
        layout={{ title: 'Horizontal Bar Chart' }}
      />

      {/* Bar Chart (Grouped) */}
      <Plot
        data={[
          { x: ['A', 'B', 'C'], y: [20, 14, 23], type: 'bar', name: 'Group 1' },
          { x: ['A', 'B', 'C'], y: [12, 18, 29], type: 'bar', name: 'Group 2' },
        ]}
        layout={{ title: 'Grouped Bar Chart', barmode: 'group' }}
      />

      {/* Bar Chart (Stacked) */}
      <Plot
        data={[
          { x: ['A', 'B', 'C'], y: [20, 14, 23], type: 'bar', name: 'Stack 1' },
          { x: ['A', 'B', 'C'], y: [12, 18, 29], type: 'bar', name: 'Stack 2' },
        ]}
        layout={{ title: 'Stacked Bar Chart', barmode: 'stack' }}
      />

      {/* Pie Chart */}
      <Plot
        data={[
          { values: [19, 26, 55], labels: ['A', 'B', 'C'], type: 'pie' },
        ]}
        layout={{ title: 'Pie Chart' }}
      />

      {/* Donut Chart */}
      <Plot
        data={[
          { values: [19, 26, 55], labels: ['A', 'B', 'C'], type: 'pie', hole: 0.4 },
        ]}
        layout={{ title: 'Donut Chart' }}
      />

      {/* Bubble Chart */}
      <Plot
        data={[
          {
            x: [1, 2, 3, 4],
            y: [10, 11, 12, 13],
            mode: 'markers',
            type: 'scatter',
            marker: { size: [40, 60, 80, 100], color: 'green' },
          },
        ]}
        layout={{ title: 'Bubble Chart' }}
      />

      {/* Area Chart (filled line plot) */}
      <Plot
        data={[
          {
            x: [1, 2, 3, 4],
            y: [10, 12, 15, 20],
            mode: 'lines',
            type: 'scatter',
            fill: 'tozeroy',
            line: { color: 'purple' },
          },
        ]}
        layout={{ title: 'Area Chart (Filled Line)' }}
      />
    </div>
  );
}
