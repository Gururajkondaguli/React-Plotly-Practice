import React, { useEffect, useState } from "react";
import Plot from "react-plotly.js";
import { fetchFreightData } from "../services/freightService";

function MultiTypeFreightLineChart() {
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

export default MultiTypeFreightLineChart;









// import React, { useEffect, useState } from "react";
// import Plot from "react-plotly.js";
// import { fetchFreightData } from "../services/freightService";
// import "./MultiTypeFreightLineChart.css";


// //--------------------------------No need Chronological Order------------------//
// import { parseMonthYear } from "./utils/dateUtils";
// //--------------------------------No need Chronological Order------------------//




// function MultiTypeFreightLineChart() {

//   // ===============================
//   // STATE VARIABLES
//   // ===============================

//   // Raw API data
//   const [freightData, setFreightData] = useState([]);




//   // Date filters (calendar inputs)
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // Hide / show numbers toggle
//   const [hideNumbers, setHideNumbers] = useState(false);

//   // Loading & error states
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // ===============================
//   // FREIGHT TYPES (LINES)
//   // ===============================
//   const types = [
//     "Total",
//     "BT",
//     "OST",
//     "Handling",
//     "BMCO",
//     "WF",
//     "Hosur",
//     "DLI",
//     "HDBMCO",
//     "HDWF",
//     "HDHOSUR"
//   ];

//   // ===============================
//   // FETCH DATA ON PAGE LOAD
//   // ===============================
//   useEffect(() => {
//     fetchFreightData()
//       .then(data => {
//         setFreightData(data);
//         setLoading(false);
//       })
//       .catch(err => {
//         setError(err.message);
//         setLoading(false);
//       });
//   }, []);

//   // ===============================
//   // FILTER DATA BY DATE
//   // ===============================
//  const filteredData = (freightData ?? []).filter(item => {
//   if (!startDate || !endDate) return true;

//   const itemDate = parseMonthYear(item.Month);
//   return itemDate >= startDate && itemDate <= endDate;
// });


//   // ===============================
//   // BUILD CHART LINES
//   // ===============================
//   const plotLines = types.map(type => {
//     const filtered = filteredData.filter(item => item.type === type);

//     return {


//       //-------------------------------------------------------------------//

//       //--------x: filtered.map(item => item.Month),----->Change to------//
//      x: filtered.map(item => parseMonthYear(item.Month)),

    

//        //-------------------------------------------------------------------//
//       y: filtered.map(item =>
//         hideNumbers ? 0 : item.Fright
//       ),
//       type: "scatter",
//       mode: "lines+markers",
//       name: type
//     };
//   });

//   if (loading) return <p>Loading dashboard...</p>;
//   if (error) return <p>Error: {error}</p>;

//   // ===============================
//   // UI RENDER
//   // ===============================
//   return (
//     <div className="rake-container">

//       {/* ================= HEADER ================= */}
//       <h2 className="title">RAKE BILL DETAILS -MONTH ARE IN CHRONOLOGICAL ORDER</h2>
 
//       {/* ================= FILTER BAR ================= */}
//       <div className="filters">
//         <div>
//           <label>Start Date</label>
//           <input
//             type="date"
//             value={startDate}
//             onChange={e => setStartDate(e.target.value)}
//           />
//         </div>

//         <div>
//           <label>End Date</label>
//           <input
//             type="date"
//             value={endDate}
//             onChange={e => setEndDate(e.target.value)}
//           />
//         </div>

//        <div className="buttons">
//          <button className="btn search">Search</button>
//         <button
//           className="btn hide"
//           onClick={() => setHideNumbers(!hideNumbers)}
//         >
//           Hide number
//         </button>
//         <button className="btn download">Download</button>
//        </div>
//       </div>

//       {/* ================= SUMMARY TABLE ================= */}
//       <table className="summary-table">
//         <thead>
//           <tr>
//             <th className="th">Year</th>
//             <th className="th">Total Fr (Cr)</th>
//             <th className="th">Total Tonnes</th>
//             <th className="th">BT Fr</th>
//             <th className="th">OST Fr</th>
//             <th className="th">Handling Fr</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             <td>2025</td>
//             <td>{hideNumbers ? "***" : "33.61"}</td>
//             <td>{hideNumbers ? "***" : "7,71,500"}</td>
//             <td>{hideNumbers ? "***" : "31.15"}</td>
//             <td>{hideNumbers ? "***" : "2.00"}</td>
//             <td>{hideNumbers ? "***" : "7.69"}</td>
//           </tr>
//         </tbody>
//       </table>

//       {/* ================= LINE CHART ================= */}
//       <div className="chart-box">
//         <Plot
//             data={plotLines}
//             layout={{
//             autosize: true,          // ✅ auto fit container
//             title: "Rake Bill Details",
//           //--------------------------------No need Chronological Order-----
//           // 
//           //xaxis: { title: "Month" },----->Change to this//  
//             xaxis: {
//                     title: "Month",
//                     type: "date",        // ⭐ IMPORTANT
//                     tickformat: "%b %Y"  // shows Apr 2025
//                   },
//             //--------------------------------No need Chronological Order------------------//
//             yaxis: { title: "Freight (Cr)" },
//             legend: { orientation: "h" }
//             }}
//             style={{ width: "100%", height: "100%" }}  // ✅ full width & height
//             useResizeHandler={true}                     // ✅ resize on window resize
//         />
        

//       </div>
//     </div>
//   );
// }

// export default MultiTypeFreightLineChart;