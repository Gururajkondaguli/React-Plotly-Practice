import React from 'react';
import Plot from 'react-plotly.js';
import './RakeBillDashboard.css'; // Optional: for styling

export default function RakeBillDashboard() {
  return (
    <div className="dashboard-container">

      <h1>RakeBillDashboard</h1>
      <h2>RAKE BILL DETAILS - 2025</h2>

      {/* Summary Table */}
      <table className="summary-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Fr (₹ cr)</th>
            <th>Tonnes</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Total</td><td>33.61</td><td>7,71,500</td></tr>
          <tr><td>BT</td><td>31.15</td><td>7,15,332</td></tr>
          <tr><td>OST</td><td>2.00</td><td>56,131</td></tr>
          <tr><td>Handling</td><td>7.69</td><td>7,63,015</td></tr>
        </tbody>
      </table>

      {/* Line Chart */}
      <Plot
        data={[
          {
            x: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            y: [0, 0, 0, 2.70, 6.94, 5.83, 1.31, 8.53, 4.45, 3.38, 0, 0],
            type: 'scatter',
            mode: 'lines+markers',
            name: 'Total',
            line: { color: 'blue' },
          },
          {
            x: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            y: [0, 0, 0, 0.25, 0.48, 0.47, 0.34, 0, 0.43, 0.21, 0.31, 0],
            type: 'scatter',
            mode: 'lines+markers',
            name: 'OST',
            line: { color: 'green' },
          },
        ]}
        layout={{
          title: 'Rake Bill Details',
          xaxis: { title: 'Month' },
          yaxis: { title: 'Freight (₹ cr)' },
          legend: { orientation: 'h' },
          margin: { t: 40, l: 50, r: 30, b: 50 },
        }}
        style={{ width: '100%', height: '500px' }}
      />
    </div>
  );
}