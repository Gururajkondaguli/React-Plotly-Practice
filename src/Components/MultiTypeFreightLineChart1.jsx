import React, { useEffect, useState } from "react";
import Plot from "react-plotly.js";
import { fetchFreightData } from "../services/freightService";
import "./MultiTypeFreightLineChart.css";


 




function MultiTypeFreightLineChart1() {

  // ===============================
  // STATE VARIABLES
  // ===============================

  // Raw API data
  const [freightData, setFreightData] = useState([]);




  // Date filters (calendar inputs)
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Hide / show numbers toggle
  const [hideNumbers, setHideNumbers] = useState(false);

  // Loading & error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ===============================
  // FREIGHT TYPES (LINES)
  // ===============================
  const types = [
    "Total",
    "BT",
    "OST",
    "Handling",
    "BMCO",
    "WF",
    "Hosur",
    "DLI",
    "HDBMCO",
    "HDWF",
    "HDHOSUR"
  ];

  // ===============================
  // FETCH DATA ON PAGE LOAD
  // ===============================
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

  // ===============================
  // FILTER DATA BY DATE
  // ===============================
  const filteredData = freightData.filter(item => {
    if (!startDate || !endDate) return true;
    return item.date >= startDate && item.date <= endDate;
  });

  // ===============================
  // BUILD CHART LINES
  // ===============================
  const plotLines = types.map(type => {
    const filtered = filteredData.filter(item => item.type === type);

    return {


      //-------------------------------------------------------------------//

       x: filtered.map(item => item.Month),
      y: filtered.map(item =>
        hideNumbers ? 0 : item.Fright
      ),
      type: "scatter",
      mode: "lines+markers",
      name: type
    };
  });

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p>Error: {error}</p>;

  // ===============================
  // UI RENDER
  // ===============================
  return (
    <div className="rake-container">

 

      {/* ================= SUMMARY TABLE ================= */}
      <table className="summary-table">
        <thead>
          <tr>
            <th className="th">Year</th>
            <th className="th">Total Fr (Cr)</th>
            <th className="th">Total Tonnes</th>
            <th className="th">BT Fr</th>
            <th className="th">OST Fr</th>
            <th className="th">Handling Fr</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2025</td>
            <td>{hideNumbers ? "***" : "33.61"}</td>
            <td>{hideNumbers ? "***" : "7,71,500"}</td>
            <td>{hideNumbers ? "***" : "31.15"}</td>
            <td>{hideNumbers ? "***" : "2.00"}</td>
            <td>{hideNumbers ? "***" : "7.69"}</td>
          </tr>
        </tbody>
      </table>

      {/* ================= LINE CHART ================= */}
      <div className="chart-box">
        <Plot
            data={plotLines}
            layout={{
            autosize: true,          // ✅ auto fit container
            title: "Rake Bill Details",
           xaxis: { title: "Month" },
            yaxis: { title: "Freight (Cr)" },
            legend: { orientation: "h" }
            }}
            style={{ width: "100%", height: "100%" }}  // ✅ full width & height
            useResizeHandler={true}                     // ✅ resize on window resize
        />
        

      </div>
    </div>
  );
}

export default MultiTypeFreightLineChart1;