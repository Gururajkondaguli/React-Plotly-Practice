import React from 'react';
import Plot from 'react-plotly.js';

export default function StatsAndGeoCharts() {
  return (
    <div>

      <h1>StatsAndGeoCharts</h1>
      {/* Box Plot */}
      <Plot
        data={[
          { y: [7, 8, 5, 6, 7, 8, 9], type: 'box', name: 'Box A' },
          { y: [6, 7, 4, 5, 6, 7, 8], type: 'box', name: 'Box B' },
        ]}
        layout={{ title: 'Box Plot' }}
      />

      {/* Violin Plot */}
      <Plot
        data={[
          { y: [7, 8, 5, 6, 7, 8, 9], type: 'violin', name: 'Violin A', box: { visible: true } },
          { y: [6, 7, 4, 5, 6, 7, 8], type: 'violin', name: 'Violin B', box: { visible: true } },
        ]}
        layout={{ title: 'Violin Plot' }}
      />

      {/* Histogram */}
      <Plot
        data={[
          { x: [1, 2, 2, 3, 3, 3, 4, 4, 5], type: 'histogram' },
        ]}
        layout={{ title: 'Histogram' }}
      />

      {/* 2D Histogram Heatmap */}
      <Plot
        data={[
          {
            x: [1, 2, 2, 3, 3, 3, 4, 4, 5],
            y: [1, 2, 2, 3, 3, 4, 4, 5, 5],
            type: 'histogram2d',
          },
        ]}
        layout={{ title: '2D Histogram Heatmap' }}
      />

      {/* Density Plot (using histogram2dcontour) */}
      <Plot
        data={[
          {
            x: [1, 2, 2, 3, 3, 3, 4, 4, 5],
            y: [1, 2, 2, 3, 3, 4, 4, 5, 5],
            type: 'histogram2dcontour',
          },
        ]}
        layout={{ title: 'Density Plot' }}
      />




      <h1>Geo Charts</h1>

      {/* Choropleth Map */}
      <Plot
        data={[
          {
            type: 'choropleth',
            locationmode: 'USA-states',
            locations: ['CA', 'TX', 'NY'],
            z: [10, 20, 30],
            text: ['California', 'Texas', 'New York'],
            autocolorscale: true,
          },
        ]}
        layout={{
          title: 'Choropleth Map (USA)',
          geo: { scope: 'usa' },
        }}
      />
      
                 
      {/* Scatter Geo */}
      <Plot
        data={[
          {
            type: 'scattergeo',
            mode: 'markers',
            locations: ['USA', 'CAN', 'MEX'],
            marker: { size: 10, color: 'red' },
            text: ['United States', 'Canada', 'Mexico'],
          },
        ]}
        layout={{
          title: 'Scatter Geo',
          geo: { scope: 'north america' },
        }}
      />

      {/* Bubble Map */}
      <Plot
        data={[
          {
            type: 'scattergeo',
            mode: 'markers',
            locations: ['USA', 'CAN', 'MEX'],
            marker: { size: [20, 30, 40], color: 'blue' },
            text: ['United States', 'Canada', 'Mexico'],
          },
        ]}
        layout={{
          title: 'Bubble Map',
          geo: { scope: 'north america' },
        }}
      />

      {/* Mapbox Layer (requires token) */}
      <Plot
        data={[
          {
            type: 'scattermapbox',
            lat: [37.7749, 40.7128],
            lon: [-122.4194, -74.0060],
            mode: 'markers',
            marker: { size: 14 },
            text: ['San Francisco', 'New York'],
          },
        ]}
        layout={{
          title: 'Mapbox Layer',
          mapbox: {
            style: 'open-street-map',
            center: { lat: 39, lon: -98 },
            zoom: 3,
          },
        }}
      />
    </div>
  );
}
