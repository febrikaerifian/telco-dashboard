import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';

export default function NamingPanel({ data }) {
  const isLoading = !data || !Array.isArray(data) || data.length === 0;

  const SEVERITY_COLORS = {
    Critical: "#FF0033",
    Major: "#FF8800",
    Minor: "#FFEE00",
    Warning: "#00AAFF",
  };

  // Data untuk grafik (Tetap Top 10 untuk visualisasi)
  const chartData = !isLoading 
    ? [...data].sort((a, b) => b.total_alarm - a.total_alarm).slice(0, 10) 
    : [];

  // TOTAL DARI SEMUA ROW (Menghitung total unit alarm keseluruhan)
  const totalAllAlarms = !isLoading 
    ? data.reduce((acc, cur) => acc + Number(cur.total_alarm || 0), 0) 
    : 0;

  const displayData = [...chartData].reverse();
  const names = displayData.map(item => item.Name);

  const option = {
    backgroundColor: 'transparent',
    animationDuration: 1500,
    animationEasing: 'elasticOut',
    grid: {
      left: '3%',
      right: '15%', 
      bottom: '3%',
      top: '2%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      splitLine: { 
        show: true, 
        lineStyle: { color: 'rgba(255,255,255,0.03)', type: 'dashed' } 
      },
      axisLabel: { show: false },
      axisLine: { show: false }
    },
    yAxis: {
      type: 'category',
      data: names,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: '#bddbf3', 
        fontSize: 11,
        fontWeight: '600',
        margin: 15,
        formatter: (value) => value.length > 20 ? value.substring(0, 20) + '...' : value
      }
    },
    series: [
      {
        name: 'Total Alarms',
        type: 'bar',
        barWidth: '45%',
        data: displayData.map(item => {
          const baseColor = SEVERITY_COLORS[item.Severity] || '#00AAFF';
          return {
            value: item.total_alarm,
            severity: item.Severity,
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: 'rgba(0, 204, 255, 0.05)' },
                { offset: 0.8, color: baseColor },
                { offset: 1, color: baseColor }
              ]),
              borderRadius: [0, 4, 4, 0],
              shadowBlur: 10,
              shadowColor: `${baseColor}44`
            }
          };
        }),
        label: {
          show: true,
          position: 'right',
          distance: 12,
          formatter: (params) => {
            const sev = params.data.severity || 'Minor';
            return `{val|${params.value.toLocaleString()}} {badge${sev}|${sev.toUpperCase()}}`;
          },
          rich: {
            val: {
              color: '#fff',
              fontSize: 11,
              fontWeight: '900',
              fontFamily: 'monospace',
              align: 'right'
            },
            ...Object.keys(SEVERITY_COLORS).reduce((acc, key) => {
              acc[`badge${key}`] = {
                color: key === 'Minor' ? '#000' : '#fff',
                backgroundColor: SEVERITY_COLORS[key],
                padding: [2, 6],
                borderRadius: 3,
                fontSize: 8,
                fontWeight: '900',
                width: 55,
                align: 'center'
              };
              return acc;
            }, {})
          }
        }
      }
    ]
  };

  return (
    <div className="panel" style={panelStyle}>
      <style>{`
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .skeleton-bar-chart {
          background: linear-gradient(90deg, rgba(255,255,255,0.02) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.02) 75%);
          background-size: 200% 100%;
          animation: shimmer 2s infinite linear;
          border-radius: 4px;
        }
      `}</style>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={iconBoxStyle}>
            <i className="bi bi-sort-numeric-down text-info" style={{ fontSize: '1rem' }}></i>
          </div>
          <div>
            <h3 style={titleStyle}>RANKED BY OCCURRENCE</h3>
          </div>
        </div>

        {!isLoading && (
          <div style={badgeStyle}>
            <span style={{ color: '#00ccff' }}>{totalAllAlarms.toLocaleString()}</span> TOTAL ALARMS
          </div>
        )}
      </div>

      <div style={{ flex: 1, width: '100%', position: 'relative' }}>
        {isLoading ? (
          <div style={{ padding: '10px 0', display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                <div className="skeleton-bar-chart" style={{ height: '12px', width: '25%' }}></div>
                <div className="skeleton-bar-chart" style={{ height: '22px', width: `${85 - (i * 10)}%` }}></div>
              </div>
            ))}
          </div>
        ) : (
          <ReactECharts 
            option={option} 
            style={{ height: '100%', minHeight: '300px' }}
            notMerge={true} 
          />
        )}
      </div>
    </div>
  );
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
