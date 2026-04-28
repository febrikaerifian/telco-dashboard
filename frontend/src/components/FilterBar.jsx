import { useEffect, useState } from "react";
import { sendFilter } from "../services/ws";

export default function FilterBar() {
  const [cluster, setCluster] = useState("");
  const [clusters, setClusters] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/api/clusters")
      .then((res) => res.json())
      .then((data) => setClusters(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    sendFilter({ cluster, startDate, endDate });
  }, [cluster, startDate, endDate]);

  const inputStyle = {
    background: "transparent",
    color: "#fff",
    border: "none",
    borderBottom: "1px solid rgba(23, 125, 220, 0.4)",
    borderRadius: "0",
    padding: "6px 4px", // Padding vertikal ditambah agar terlihat lebih turun
    fontSize: "12px",
    fontWeight: "600",
    outline: "none",
    cursor: "pointer",
    transition: "all 0.3s ease",
    lineHeight: "1.2"
  };

  const labelStyle = {
    fontSize: '11px',
    color: '#00ccff',
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    whiteSpace: 'nowrap',
    paddingTop: '4px' // Menurunkan posisi label agar sejajar teks input
  };

  return (
    <div className="d-flex justify-content-end" style={{ 
      marginBottom: '10px', 
      paddingRight: '15px',
      paddingTop: '20px' // Menurunkan seluruh baris filter
    }}>
      <div className="d-flex align-items-center gap-4">
        
        {/* CLUSTER AREA */}
        <div className="d-flex align-items-center gap-2">
          <label style={labelStyle}>Cluster:</label>
          <select
            style={inputStyle}
            className="filter-minimal"
            value={cluster}
            onChange={(e) => setCluster(e.target.value)}
          >
            <option value="" style={{ background: '#0a1929' }}>All Clusters</option>
            {clusters.map((c, i) => (
              <option key={i} value={c.cluster} style={{ background: '#0a1929' }}>
                {c.cluster}
              </option>
            ))}
          </select>
        </div>

        {/* START DATE */}
        <div className="d-flex align-items-center gap-2">
          <label style={labelStyle}>Start:</label>
          <input
            type="date"
            style={inputStyle}
            className="filter-minimal"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        {/* END DATE */}
        <div className="d-flex align-items-center gap-2">
          <label style={labelStyle}>End:</label>
          <input
            type="date"
            style={inputStyle}
            className="filter-minimal"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        {/* RESET ACTION */}
        {(cluster || startDate || endDate) && (
          <button 
            onClick={() => { setCluster(""); setStartDate(""); setEndDate(""); }}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#ff4d4f',
              fontSize: '10px',
              fontWeight: 'bold',
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              paddingTop: '6px', // Menyejajarkan tombol reset
              borderLeft: '1px solid rgba(255,255,255,0.1)',
              paddingLeft: '15px',
              marginLeft: '5px'
            }}
          >
            Reset
          </button>
        )}
      </div>

      <style>{`
        .filter-minimal:hover {
          border-bottom-color: #00ccff !important;
          color: #00ccff !important;
        }
        .filter-minimal:focus {
          border-bottom-color: #00ccff !important;
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(0.8) sepia(100%) saturate(10000%) hue-rotate(180deg);
          cursor: pointer;
          font-size: 14px;
          margin-left: 5px;
        }
      `}</style>
    </div>
  );
}
