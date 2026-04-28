import { useEffect, useState } from "react";
import { connectWS } from "../services/ws";

import AgingPanel from "../components/AgingPanel";
import SummaryPanel from "../components/SummaryPanel";
import NamingPanel from "../components/NamingPanel";
import CriticalPanel from "../components/CriticalPanel";
import AvailabilityPanel from "../components/AvailabilityPanel";
import ClearancePanel from "../components/ClearancePanel";
import FilterBar from "../components/FilterBar";
import logoTelco from "../assets/logo.png";

function App() {
  const [data, setData] = useState({});

  useEffect(() => {
    // Menghubungkan WebSocket dan memperbarui data tanpa trigger animasi
    connectWS((incoming) => {
      setData(incoming);
    });
  }, []);

  // Pastikan data memiliki fallback array kosong agar tidak error saat render
  const summary = Array.isArray(data.summary) ? data.summary : [];
  const aging = Array.isArray(data.aging) ? data.aging : [];
  const naming = Array.isArray(data.alarmname) ? data.alarmname : [];
  const critical = Array.isArray(data.critical) ? data.critical : [];
  const availability = Array.isArray(data.availability) ? data.availability : [];
  const clearance = Array.isArray(data.clearance) ? data.clearance : [];

  return (
    <div className="container-fluid px-3">

     {/* HEADER */}
<div className="d-flex justify-content-between align-items-center mb-4 flex-wrap border-bottom pb-1 pt-1">
  
  {/* GROUP: LOGO + JUDUL (Mepet ke Kiri) */}
  <div className="d-flex align-items-center">
    {/* LOGO BOX */}
    <div style={{
      width: '55px',
      height: '45px',
      background: 'rgba(5, 36, 44, 0.1)',
      borderRadius: '8px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: '10px' // Jarak kecil antara logo dan judul
    }}>
      <img 
        src={logoTelco}
        alt="Logo" 
        style={{ 
          maxWidth: '100%', 
          maxHeight: '100%', 
          objectFit: 'contain' 
        }} 
      />
    </div>

    {/* JUDUL HALAMAN */}
    <h4 className="mb-0" style={{
      background: 'linear-gradient(90deg, #fff 0%, #00ccff 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      fontWeight: '800',
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
      fontSize: '1.4rem'
    }}>
      4G Network Alarms Overview
    </h4>
  </div>

  {/* FILTER BAR (Tetap di Kanan) */}
  <FilterBar />
</div>

      <div className="row g-3 align-items-stretch">
        
        {/* TOP AGING */}
        <div className="col-lg-8 d-flex">
          <div className="w-100">
            <AgingPanel data={aging} />
          </div>
        </div>
        {/* SUMMARY */}
        <div className="col-lg-4 d-flex">
          <div className="w-100">
            {/* refreshKey dihapus dari sini */}
            <SummaryPanel data={summary} />
          </div>
        </div>
        {/* ALARM RANK */}
        <div className="col-lg-4 d-flex">
          <div className="w-100">
            <NamingPanel data={naming} />
          </div>
        </div>
        <div className="col-lg-8 d-flex">
          <div className="w-100">
            <CriticalPanel data={critical} />
          </div>
        </div>
        <div className="col-lg-8 d-flex">
          <div className="w-100">
            <AvailabilityPanel data={availability} />
          </div>
        </div>
        <div className="col-lg-4 d-flex">
          <div className="w-100">
            <ClearancePanel data={clearance} />
          </div>
        </div>
      </div>

    </div>
  );
}

export default App;
