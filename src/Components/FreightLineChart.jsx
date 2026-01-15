import React, { useEffect, useState } from "react";
import Plot from "react-plotly.js";

function AllTypesLineChart() {
  const [freightData, setFreightData] = useState([]);

  // All types you mentioned
  const types = [
    "BT",
    "Fright",
    "Handling",
    "OST",
    "BMCO",
    "WF",
    "Hosur",
    "DLI",
    "HANDLING",
    "HDBMCO",
    "HDWF",
    "HDHOSUR"
  ];

  useEffect(() => {
    fetch("http://localhost:8000/freight-data", {
      method: "GET"
    })
      .then(res => res.json())
      .then(result => {
        setFreightData(result.response); // Array(69)
      })
      .catch(err => console.error(err));
  }, []);

  // Create ONE line per type (all lines in same graph)
  const traces = types.map(type => {
    const filtered = freightData.filter(item => item.type === type);

    return {
      x: filtered.map(item => item.Month),
      y: filtered.map(item => item.Fright),
      type: "scatter",
      mode: "lines+markers",
      name: type
    };
  });

  return (
    <div>
      <h3>Freight Trend (All Types in One Graph)</h3>

      <Plot
        data={traces}
        layout={{
          width: 1100,
          height: 500,
          xaxis: { title: "Month" },
          yaxis: { title: "Freight Amount" },
          legend: {
            orientation: "h",
            y: -0.3
          }
        }}
      />
    </div>
  );
}

export default AllTypesLineChart;
