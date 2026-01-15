import React from 'react';
import Plot from 'react-plotly.js';

export default function HeatmapMatrixCharts() {
  return (
    <div>

      <h1>HeatmapMatrixCharts</h1>
      {/* Heatmap */}
      <Plot
        data={[
          {
            z: [
              [1, 20, 30],
              [20, 1, 60],
              [30, 60, 1],
            ],
            type: 'heatmap',
            colorscale: 'Viridis',
          },
        ]}
        layout={{ title: 'Heatmap Chart' }}
      />

      {/* Contour Plot */}
      <Plot
        data={[
          {
            z: [
              [10, 10.625, 12.5, 15.625, 20],
              [5.625, 6.25, 8.125, 11.25, 15.625],
              [2.5, 3.125, 5, 8.125, 12.5],
              [0.625, 1.25, 3.125, 6.25, 10.625],
              [0, 0.625, 2.5, 5.625, 10],
            ],
            type: 'contour',
            colorscale: 'Jet',
          },
        ]}
        layout={{ title: 'Contour Plot' }}
      />

      {/* Surface Plot (2D Projection) */}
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
            contours: {
              z: { show: true, usecolormap: true, highlight: true, project: { z: true } },
            },
          },
        ]}
        layout={{ title: 'Surface Plot (2D Projection)' }}
      />
    </div>
  );
}
