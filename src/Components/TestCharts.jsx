import React from 'react';
import Plot from 'react-plotly.js';

function TestCharts() {
  return (
    <div>

      <h1>TestCharts</h1>
      {/* Scatter Plot */}
      <Plot
        data={[{ x: [1,2,3], y: [2,6,3], type: 'scatter', mode: 'lines+markers', marker: {color: 'red'} }]}
        layout={{ title: 'Scatter Plot' }}
      />

      {/* Bar Chart */}
      <Plot
        data={[{ x: ['A','B','C'], y: [20,14,23], type: 'bar' }]}
        layout={{ title: 'Bar Chart' }}
      />

      {/* Pie Chart */}
      <Plot
        data={[{ values: [19,26,55], labels: ['A','B','C'], type: 'pie' }]}
        layout={{ title: 'Pie Chart' }}
      />
    </div>
  );
}

export default TestCharts;
