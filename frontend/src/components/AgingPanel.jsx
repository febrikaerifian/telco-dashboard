import { useEffect, useState, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";

export default function AgingPanel({ data, refreshKey }) {
  const [animate, setAnimate] = useState(false);
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);

  const isLoading = !data || data.length === 0;

  const TEXT_COLORS = {
    Critical: "#FF0033", Major: "#FF8800", Minor: "#FFEE00", Warning: "#00AAFF",
  };

  // 1. Definisi Kolom (Sesuai Struktur Aging)
  const columns = useMemo(() => [
    { accessorKey: "cluster", header: "CLUSTER", size: 12 },
    { accessorKey: "Severity", header: "SEVERITY", size: 10 },
    { accessorKey: "sitename", header: "SITE NAME", size: 22 },
    { accessorKey: "Name", header: "ALARM NAME", size: 18 },
    { accessorKey: "first_ts", header: "FIRST OCCUR", size: 13 },
    { accessorKey: "last_ts", header: "LAST OCCUR", size: 13 },
    { accessorKey: "aging_text", header: "DURATION", size: 12 },
  ], []);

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

  useEffect(() => {
    setAnimate(true);
    const t = setTimeout(() => setAnimate(false), 800);
    return () => clearTimeout(t);
  }, [refreshKey]);

  return (
    <div className={`panel ${animate ? "flash" : ""}`} style={panelStyle}>
      {/* Header Section - Identik dengan Impact to KPI */}
      <div style={{ ...headerStyle, marginBottom: '8px', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={iconBoxStyle}>
            <i className="bi bi-clock-history text-info" style={{ fontSize: '1rem' }}></i>
          </div>
          <div>
            <h3 style={titleStyle}>TOP 10 AGING ALARMS</h3>
          </div>
        </div>
        
        {!isLoading && (
          <div style={badgeStyle}>
           TOP <span style={{ color: '#00ccff' }}>{table.getRowModel().rows.length}</span> AGING
          </div>
        )}
      </div>

      {/* Table Section */}
      <div style={containerStyle}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
          <thead style={{ position: 'sticky', top: 0, zIndex: 10, background: '#0c1d2e' }}>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id} style={{ ...thStyle, width: `${header.getSize()}%` }}>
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
              [...Array(10)].map((_, i) => (
                <tr key={i}>
                  {columns.map((col, j) => (
                    <td key={j} style={{ ...tdStyle, width: `${col.size}%` }}>
                      <div className="skeleton-bar"></div>
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              table.getRowModel().rows.map((row, i) => (
                <tr key={row.id} className="table-row-hover fade-in-row" style={{ animationDelay: `${i * 0.03}s` }}>
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} style={{ ...tdStyle, width: `${cell.column.getSize()}%` }}>
                      {renderAgingCell(cell, TEXT_COLORS)}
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
        .table-row-hover:hover { background-color: rgba(255, 255, 255, 0.04) !important; }
        .flash { border-color: rgba(0, 204, 255, 0.4) !important; box-shadow: 0 0 20px rgba(0, 204, 255, 0.2) !important; }
      `}</style>
    </div>
  );
}

function renderAgingCell(cell, TEXT_COLORS) {
  const value = cell.getValue();
  const columnId = cell.column.id;

  if (columnId === "Severity") {
    return (
      <span style={{
        border: `1px solid ${TEXT_COLORS[value] || '#FF0033'}`,
        color: TEXT_COLORS[value] || '#FF0033',
        padding: "1px 6px", borderRadius: "3px", fontSize: "8px", fontWeight: "900",
        backgroundColor: `${TEXT_COLORS[value]}15`, display: "inline-block", minWidth: '55px', textAlign: 'center'
      }}>{value}</span>
    );
  }

  const styles = {
    cluster: { color: '#90a4ae' },
    sitename: { color: '#eceff1', fontWeight: '700' },
    Name: { color: '#90caf9' },
    first_ts: { color: '#ffa726', textAlign: 'right', fontFamily: 'monospace', fontSize: '10px' },
    last_ts: { color: '#ff7043', textAlign: 'right', fontFamily: 'monospace', fontSize: '10px' },
    aging_text: { color: '#56bb53', textAlign: 'right', fontWeight: 'bold', fontFamily: 'monospace' }
  };

  return <div style={{ ...styles[columnId], overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</div>;
}

const panelStyle = { 
  height: '100%', 
  background: 'linear-gradient(145deg, #0a1929 0%, #0d2137 100%)', 
  borderRadius: '12px', 
  padding: '16px', 
  display: 'flex', 
  flexDirection: 'column', 
  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.8)', 
  border: '1px solid rgba(255, 255, 255, 0.05)', 
  overflow: 'hidden' 
};

const headerStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center' };

const titleStyle = { 
  fontSize: '16px', color: '#e0e0e0', fontWeight: '780', margin: 0, lineHeight: '1.2',
  letterSpacing: '-0.5px', fontFamily: "'Inter', sans-serif"
};

const iconBoxStyle = {
  width: '32px', height: '32px', borderRadius: '8px',
  background: 'rgba(0, 204, 255, 0.1)', display: 'flex',
  alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(0, 204, 255, 0.2)'
};

const badgeStyle = {
  fontSize: '11px', padding: '4px 12px', borderRadius: '20px',
  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', color: '#90a4ae'
};

const containerStyle = { width: '100%', flexGrow: 1, overflowY: 'auto' };

const thStyle = { 
  padding: '12px 10px', fontSize: '11px', color: '#546e7a', fontWeight: '800',
  textAlign: 'left', borderBottom: '1px solid rgba(23, 125, 220, 0.3)',
  backgroundColor: '#0c1d2e', textTransform: 'uppercase'
};

const tdStyle = { 
  padding: '5px 10px', fontSize: '11px', color: '#cfd8dc', whiteSpace: 'nowrap',
  overflow: 'hidden', textOverflow: 'ellipsis', borderBottom: '1px solid rgba(255, 255, 255, 0.02)'
};
