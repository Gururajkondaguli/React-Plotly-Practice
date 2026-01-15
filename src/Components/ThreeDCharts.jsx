import React from 'react';
import Plot from 'react-plotly.js';

export default function ThreeDCharts() {
  return (
    <div>
      <h1>ThreeDCharts</h1>
      {/* 3D Scatter Plot */}
      <Plot
        data={[
          {
            x: [1, 2, 3, 4],
            y: [10, 15, 13, 17],
            z: [5, 6, 7, 8],
            mode: 'markers',
            type: 'scatter3d',
            marker: { size: 5, color: 'red' },
          },
        ]}
        layout={{ title: '3D Scatter Plot', autosize: true }}
      />

      {/* 3D Line Plot */}
      <Plot
        data={[
          {
            x: [1, 2, 3, 4],
            y: [10, 15, 13, 17],
            z: [5, 6, 7, 8],
            mode: 'lines',
            type: 'scatter3d',
            line: { width: 6, color: 'blue' },
          },
        ]}
        layout={{ title: '3D Line Plot', autosize: true }}
      />

      {/* 3D Surface Plot */}
      <Plot
        data={[
          {
            z: [
              [8, 8, 8, 8],
              [6, 6, 6, 6],
              [4, 4, 4, 4],
              [2, 2, 2, 2],
            ],
            type: 'surface',
          },
        ]}
        layout={{ title: '3D Surface Plot', autosize: true }}
      />

      {/* 3D Mesh Plot */}
      <Plot
        data={[
          {
            x: [0, 1, 2, 0],
            y: [0, 0, 1, 2],
            z: [0, 2, 0, 1],
            i: [0, 0, 0, 1],
            j: [1, 2, 3, 2],
            k: [2, 3, 1, 3],
            type: 'mesh3d',
            opacity: 0.5,
            color: 'orange',
          },
        ]}
        layout={{ title: '3D Mesh Plot', autosize: true }}
      />

      {/* 3D Volume Rendering */}
      <Plot
        data={[
          {
            type: 'volume',
            x: [0, 1, 2, 3, 4, 5],
            y: [0, 1, 2, 3, 4, 5],
            z: [0, 1, 2, 3, 4, 5],
            value: [1, 2, 3, 4, 5, 6],
            isomin: 1,
            isomax: 6,
            opacity: 0.1,
            surface: { count: 20 },
          },
        ]}
        layout={{ title: '3D Volume Rendering', autosize: true }}
      />
    </div>
  );
}
