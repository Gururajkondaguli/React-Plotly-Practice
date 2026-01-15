import React, { useEffect, useState } from "react";
import Plot from "react-plotly.js";
import { fetchFreightData } from "../services/freightService";

function freightData() {
  const [freightData, setFreightData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
    fetchFreightData()
      .then(data => {
        setFreightData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading chart...</p>;
  if (error) return <p>Error: {error}</p>;

  const plotLines = types.map(type => {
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
      <h3>Freight Trend by Type</h3>

      <Plot
        data={plotLines}
        layout={{
          width: 1000,
          height: 500,
          xaxis: { title: "Month" },
          yaxis: { title: "Freight Amount" },
          legend: { orientation: "h" }
        }}
      />
    </div>
  );
}

export default freightData;
