import React from 'react';
import Plot from 'react-plotly.js';

export default function SpecializedCharts() {
  return (
    <div>


      <h1>SpecializedCharts</h1>
      {/* Treemap */}
      <Plot
        data={[
          {
            type: 'treemap',
            labels: ['Earth', 'Land', 'Ocean', 'Forest', 'Desert'],
            parents: ['', 'Earth', 'Earth', 'Land', 'Land'],
            values: [10, 4, 6, 2, 2],
          },
        ]}
        layout={{ title: 'Treemap Chart' }}
      />

      {/* Sunburst */}
      <Plot
        data={[
          {
            type: 'sunburst',
            labels: ['Earth', 'Land', 'Ocean', 'Forest', 'Desert'],
            parents: ['', 'Earth', 'Earth', 'Land', 'Land'],
            values: [10, 4, 6, 2, 2],
          },
        ]}
        layout={{ title: 'Sunburst Chart' }}
      />

      {/* Icicle */}
      <Plot
        data={[
          {
            type: 'icicle',
            labels: ['Earth', 'Land', 'Ocean', 'Forest', 'Desert'],
            parents: ['', 'Earth', 'Earth', 'Land', 'Land'],
            values: [10, 4, 6, 2, 2],
          },
        ]}
        layout={{ title: 'Icicle Chart' }}
      />

      {/* Sankey Diagram */}
      <Plot
        data={[
          {
            type: 'sankey',
            orientation: 'h',
            node: {
              pad: 15,
              thickness: 20,
              line: { color: 'black', width: 0.5 },
              label: ['Input', 'Process A', 'Process B', 'Output'],
            },
            link: {
              source: [0, 0, 1, 2],
              target: [1, 2, 3, 3],
              value: [8, 4, 2, 2],
            },
          },
        ]}
        layout={{ title: 'Sankey Diagram' }}
      />

      {/* Parallel Coordinates */}
      <Plot
        data={[
          {
            type: 'parcoords',
            dimensions: [
              { range: [1, 5], label: 'A', values: [1, 4, 3] },
              { range: [1, 5], label: 'B', values: [2, 2, 5] },
              { range: [1, 5], label: 'C', values: [3, 1, 4] },
            ],
          },
        ]}
        layout={{ title: 'Parallel Coordinates' }}
      />

      {/* Parallel Categories */}
      <Plot
        data={[
          {
            type: 'parcats',
            dimensions: [
              { label: 'Category', values: ['A', 'B', 'A', 'C'] },
              { label: 'Group', values: ['X', 'Y', 'X', 'Z'] },
            ],
          },
        ]}
        layout={{ title: 'Parallel Categories' }}
      />

      {/* Candlestick Chart */}
      <Plot
        data={[
          {
            type: 'candlestick',
            x: ['2025-01-01', '2025-01-02', '2025-01-03'],
            open: [33, 35, 37],
            high: [35, 37, 39],
            low: [31, 33, 35],
            close: [34, 36, 38],
          },
        ]}
        layout={{ title: 'Candlestick Chart' }}
      />

      {/* OHLC Chart */}
      <Plot
        data={[
          {
            type: 'ohlc',
            x: ['2025-01-01', '2025-01-02', '2025-01-03'],
            open: [33, 35, 37],
            high: [35, 37, 39],
            low: [31, 33, 35],
            close: [34, 36, 38],
          },
        ]}
        layout={{ title: 'OHLC Chart' }}
      />
    </div>
  );
}
