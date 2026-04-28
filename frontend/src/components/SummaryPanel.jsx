import ReactECharts from 'echarts-for-react';

export default function SummaryPanel({ data }) {
  // Status Loading
  const isLoading = !data || !Array.isArray(data) || data.length === 0;
  const chartData = isLoading ? [] : data;

  const totalAll = chartData.reduce((acc, cur) => acc + Number(cur.total || 0), 0);

  const colors = {
    Critical: '#FF0033',
    Major: '#FF8800',
    Minor: '#FFEE00',
    Warning: '#00AAFF'
  };

  const option = {
    backgroundColor: 'transparent',
    animationDuration: 2000,
    legend: { show: false },
    series: [
      {
        type: 'pie',
        center: ['45%', '50%'], 
        radius: ['58%', '82%'],
        avoidLabelOverlap: true,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#0a1929',
          borderWidth: 4,
          color: (params) => colors[params.name],
          shadowBlur: 15,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
        label: {
          show: true,
          formatter: '{d}%',
          color: '#ffffff',
          fontWeight: '900',
          fontSize: 11,
        },
        data: chartData.map(item => ({
          name: item.Severity,
          value: Number(item.total || 0),
          itemStyle: {
             shadowBlur: 12,
             shadowColor: (colors[item.Severity] || '#fff') + '66'
          }
        }))
      }
    ]
  };

  return (
    <div className="panel" style={panelStyle}>
      <style>{`
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .skeleton-summary {
          background: linear-gradient(90deg, rgba(255,255,255,0.02) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.02) 75%);
          background-size: 200% 100%;
          animation: shimmer 2s infinite linear;
          border-radius: 4px;
        }
      `}</style>

      {/* Header Section - Identik dengan panel lain */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={iconBoxStyle}>
            <i className="bi bi-pie-chart-fill text-info" style={{ fontSize: '1rem' }}></i>
          </div>
          <div>
            <h3 style={titleStyle}>SEVERITY DISTRIBUTION</h3>
          </div>
        </div>

        {!isLoading && (
          <div style={badgeStyle}>
            <span style={{ color: '#00ccff' }}>{totalAll.toLocaleString()}</span> TOTAL ALARMS
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flex: 1, alignItems: 'center', gap: '10px' }}>
        {/* CHART AREA */}
        <div style={{ flex: 1.2, height: '280px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {isLoading ? (
            <div className="skeleton-summary" style={{ width: '180px', height: '180px', borderRadius: '50%' }} />
          ) : (
            <ReactECharts option={option} style={{ height: '100%', width: '100%' }} notMerge={true} />
          )}
        </div>

        {/* TABLE LEGEND BOX */}
        <div style={legendBoxStyle}>
          {isLoading ? (
            [1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton-summary" style={{ height: '25px', marginBottom: '10px', width: '100%' }} />
            ))
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {chartData.map((item, i) => {
                  const percent = totalAll > 0 ? ((item.total / totalAll) * 100).toFixed(1) : 0;
                  return (
                    <tr key={i} style={{ borderBottom: i !== chartData.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none' }}>
                      <td style={{ padding: '8px 0' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{ 
                            width: '8px', height: '8px', borderRadius: '50%', 
                            background: colors[item.Severity],
                            boxShadow: `0 0 8px ${colors[item.Severity]}aa`
                          }} />
                          <span style={{ color: '#90a4ae', fontSize: '11px', fontWeight: '700' }}>{item.Severity}</span>
                        </div>
                      </td>
                      <td style={{ textAlign: 'right', color: '#eceff1', fontSize: '12px', fontWeight: '900', fontFamily: 'monospace' }}>
                        {item.total.toLocaleString()}
                      </td>
                      <td style={{ textAlign: 'right', color: '#00ccff', fontSize: '10px', fontWeight: 'bold', width: '45px' }}>
                        {percent}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

// Styles Objects - Samakan dengan NamingPanel & CriticalPanel
const panelStyle = { 
  height: '100%', 
  background: 'linear-gradient(145deg, #0a1929 0%, #0d2137 100%)', 
  borderRadius: '12px', 
  padding: '16px', 
  display: 'flex', 
  flexDirection: 'column', 
  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.8)', 
  border: '1px solid rgba(255, 255, 255, 0.05)', 
  overflow: 'hidden',
  minHeight: '350px'
};

const titleStyle = { 
  fontSize: '16px', 
  color: '#e0e0e0', 
  fontWeight: '780', 
  margin: 0, 
  lineHeight: '1.2',
  letterSpacing: '-0.5px',
  fontFamily: "'Inter', 'Segoe UI', Roboto, sans-serif",
  textTransform: 'uppercase'
};

const iconBoxStyle = {
  width: '32px',
  height: '32px',
  borderRadius: '8px',
  background: 'rgba(0, 204, 255, 0.1)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '1px solid rgba(0, 204, 255, 0.2)'
};

const badgeStyle = {
  fontSize: '11px',
  padding: '4px 12px',
  borderRadius: '20px',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.1)',
  color: '#90a4ae'
};

const legendBoxStyle = {
  flex: 0.8, 
  background: 'rgba(255, 255, 255, 0.02)', 
  borderRadius: '10px', 
  padding: '12px',
  border: '1px solid rgba(255, 255, 255, 0.05)'
};
