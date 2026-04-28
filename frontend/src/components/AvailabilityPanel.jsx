import { useEffect, useState, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";

export default function AvailabilityPanel({ data, refreshKey }) {
  const [animate, setAnimate] = useState(false);
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);

  const isLoading = !data || data.length === 0;

  // 1. Definisikan Kolom (Struktur Data)
  const columns = useMemo(() => [
    { accessorKey: "cluster", header: "Cluster" },
    { accessorKey: "Severity", header: "Severity" },
    { accessorKey: "towerid", header: "Tower ID" },
    { accessorKey: "cellname", header: "Cell Name" },
    { accessorKey: "Name", header: "Alarm Name" },
    { accessorKey: "first_ts", header: "First Occur" },
    { accessorKey: "clearance", header: "Status" },
    { accessorKey: "avail", header: "Availability" },
  ], []);

  // 2. Inisialisasi TanStack Table
  const table = useReactTable({
    data: data || [],
    columns,
    state: { sorting, columnFilters },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const TEXT_COLORS = {
    Critical: "#FF0033", Major: "#FF8800", Minor: "#FFEE00", Warning: "#00AAFF",
  };

  useEffect(() => {
    setAnimate(true);
    const t = setTimeout(() => setAnimate(false), 800);
    return () => clearTimeout(t);
  }, [refreshKey]);

  return (
    <div className={`panel ${animate ? "flash" : ""}`} style={panelStyle}>
      {/* Header Section */}
<div style={{ ...headerStyle, marginBottom: '8px', alignItems: 'flex-start' }}>
  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
    {/* Icon dengan pendaran halus (Inner Glow) */}
    <div style={{
      width: '32px',
      height: '32px',
      borderRadius: '8px',
      background: 'rgba(0, 204, 255, 0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid rgba(0, 204, 255, 0.2)'
    }}>
      <i className="bi bi-bar-chart-line-fill text-info" style={{ fontSize: '1rem' }}></i>
    </div>

    <div>
      <h3 style={titleStyle}>IMPACT TO KPI</h3>
    
    </div>
  </div>
  
  {/* Tambahkan badge jumlah data di pojok kanan agar header fungsional */}
  {!isLoading && (
    <div style={{
      fontSize: '11px',
      padding: '4px 12px',
      borderRadius: '20px',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.1)',
      color: '#90a4ae'
    }}>
      <span style={{ color: '#00ccff' }}>{table.getRowModel().rows.length}</span> Recent Alarms
    </div>
  )}
</div>



      <div style={containerStyle}>
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', tableLayout: 'fixed' }}>
          <thead style={{ position: 'sticky', top: 0, zIndex: 10, background: '#0c1d2e' }}>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id} style={thStyle}>
                    <div 
                      onClick={header.column.getToggleSortingHandler()}
                      style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '5px' }}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      <span style={{ fontSize: '10px', color: '#6f7577' }}>
                        {{ asc: ' ▲', desc: ' ▼' }[header.column.getIsSorted()] ?? ' ⇅'}
                      </span>
                    </div>
                    {!isLoading && (
                      <input
                        type="text"
                        placeholder="Filter..."
                        className="column-filter"
                        value={(header.column.getFilterValue() ?? "")}
                        onChange={e => header.column.setFilterValue(e.target.value)}
                      />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {isLoading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i}>
                  {[...Array(8)].map((_, j) => (
                    <td key={j} style={tdStyle}><div className="skeleton-bar"></div></td>
                  ))}
                </tr>
              ))
            ) : (
              table.getRowModel().rows.map((row, i) => (
                <tr key={row.id} className="table-row-hover fade-in-row" style={{ animationDelay: `${i * 0.03}s` }}>
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} style={tdStyle}>
                      {renderCellContent(cell, TEXT_COLORS)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <style>{`
        .column-filter { width: 100%; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; color: #fff; font-size: 9px; padding: 2px 4px; outline: none; transition: 0.2s; }
        .column-filter:focus { border-color: #00ccff; background: rgba(255,255,255,0.15); }
        .skeleton-bar { height: 10px; width: 80%; background: linear-gradient(90deg, rgba(255,255,255,0.02) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.02) 75%); background-size: 200% 100%; animation: shimmer 2s infinite linear; border-radius: 4px; }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .fade-in-row { opacity: 0; animation: fadeIn 0.4s ease forwards; background-color: rgba(255, 255, 255, 0.01); }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
        .flash { border-color: rgba(0, 204, 255, 0.4) !important; box-shadow: 0 0 20px rgba(0, 204, 255, 0.2) !important; }
        .table-row-hover:hover { background-color: rgba(255, 255, 255, 0.04) !important; }
      `}</style>
    </div>
  );
}

// Helper function untuk merender konten cell agar JSX tetap bersih
function renderCellContent(cell, TEXT_COLORS) {
  const value = cell.getValue();
  const columnId = cell.column.id;

  if (columnId === "Severity") {
    return (
      <span style={{
        border: `1px solid ${TEXT_COLORS[value] || '#FF0033'}`,
        color: TEXT_COLORS[value] || '#FF0033',
        padding: "2px 8px", borderRadius: "3px", fontSize: "10px", fontWeight: "900",
        backgroundColor: `${TEXT_COLORS[value]}15`, minWidth: '55px', display: 'inline-block', textAlign: 'center'
      }}>{value}</span>
    );
  }
  
  if (columnId === "clearance") {
    const isCleared = String(value).toLowerCase() === 'cleared';
    const color = isCleared ? '#2ecc71' : '#ff4d4f';
    return (
      <span style={{ color, backgroundColor: `${color}15`, padding: "2px 8px", borderRadius: "12px", fontSize: "9px", fontWeight: "900", border: `1px solid ${color}40` }}>
        {value}
      </span>
    );
  }

  return value;
}

// STYLES OBJETCS
const panelStyle = { height: '100%', background: 'linear-gradient(145deg, #0a1929 0%, #0d2137 100%)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.8)', border: '1px solid rgba(255, 255, 255, 0.05)', overflow: 'hidden' };
const headerStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' };
const titleStyle = { 
  fontSize: '16px',             // Sedikit lebih besar
  color: '#e0e0e0',             // Jangan putih murni (off-white lebih premium)
  fontWeight: '780', 
  margin: 0, 
  lineHeight: '1.2',
  letterSpacing: '-0.5px',      // Merapatkan sedikit huruf untuk gaya modern
  fontFamily: "'Inter', 'Segoe UI', Roboto, sans-serif",
};

const containerStyle = { width: '100%', flexGrow: 1, overflowY: 'auto', overflowX: 'auto' };
const thStyle = { 
  padding: '10px 8px',
  fontSize: '11px', 
  color: '#90a4ae',             // Warna abu-abu soft untuk header tabel
  fontWeight: '700', 
  textAlign: 'left', 
  textTransform: 'uppercase', 
  letterSpacing: '1px',
  backgroundColor: '#0c1d2e', 
  borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
  position: 'sticky',
  top: 0,
  zIndex: 10
};

const tdStyle = { padding: '5px 5px', fontSize: '11px', color: '#cfd8dc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', borderBottom: '1px solid rgba(255, 255, 255, 0.02)' };
