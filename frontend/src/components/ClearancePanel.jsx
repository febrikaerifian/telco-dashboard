import React from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';

export default function ClearancePanel({ data }) {
  const isLoading = !data || !Array.isArray(data) || data.length === 0;
  const categories = ['Critical', 'Major', 'Minor', 'Warning'];
  
  const severityColors = {
    Critical: '#ff4d4f',
    Major: '#ffa940',
    Minor: '#ffec3d',
    Warning: '#40a9ff'
  };

  const processData = (status) => {
    const rawData = Array.isArray(data) ? data : [];
    return categories.map(sev => {
      const match = rawData.find(d => 
        String(d.severity).toLowerCase() === sev.toLowerCase() && 
        String(d.clearance_status).toLowerCase() === status.toLowerCase()
      );
      return match ? Number(match.total) : 0;
    });
  };

  const clearedData = processData('Cleared');
  const unclearedData = processData('Uncleared');

  const totalCleared = clearedData.reduce((a, b) => a + b, 0);
  const totalUncleared = unclearedData.reduce((a, b) => a + b, 0);
  const grandTotal = totalCleared + totalUncleared || 1;
  const clearedPercent = ((totalCleared / grandTotal) * 100).toFixed(1);
  const unclearedPercent = ((totalUncleared / grandTotal) * 100).toFixed(1);

  // ECharts Option tetep dipertahankan fungsionalitasnya
  const option = {
    backgroundColor: 'transparent',
    animationDuration: 1500,
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(10, 25, 41, 0.95)',
      borderColor: 'rgba(0, 204, 255, 0.3)',
      textStyle: { color: '#fff' }
    },
    legend: { show: false },
    grid: { left: '2%', right: '25%', bottom: '2%', top: '5%', containLabel: true },
    xAxis: {
      type: 'value',
      splitLine: { show: true, lineStyle: { color: 'rgba(255,255,255,0.03)', type: 'dashed' } },
      axisLabel: { show: false }, axisLine: { show: false }
    },
    yAxis: {
      type: 'category',
      data: categories,
      axisLine: { show: false }, axisTick: { show: false },
      axisLabel: {
        margin: 15,
        formatter: (value) => `{${value}|${value.toUpperCase()}}`,
        rich: Object.keys(severityColors).reduce((acc, key) => {
          acc[key] = {
            color: severityColors[key], fontSize: 9, fontWeight: 'bold', padding: [3, 6],
            backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 4, width: 55, align: 'center'
          };
          return acc;
        }, {})
      }
    },
    series: [
      {
        name: 'Cleared', type: 'bar', stack: 'total', barWidth: '55%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: 'rgba(46, 204, 113, 0.1)' },
            { offset: 1, color: '#2ecc71' }
          ]),
          shadowBlur: 8, shadowColor: 'rgba(46, 204, 113, 0.3)'
        },
        data: clearedData
      },
      {
        name: 'Uncleared', type: 'bar', stack: 'total',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: 'rgba(231, 76, 60, 0.4)' },
            { offset: 1, color: '#e74c3c' }
          ]),
          borderRadius: [0, 4, 4, 0], shadowBlur: 8, shadowColor: 'rgba(231, 76, 60, 0.3)'
        },
        label: {
          show: true, position: 'right', distance: 10,
          formatter: (params) => `{c|C:${clearedData[params.dataIndex]}} {u|U:${params.value}}`,
          rich: {
            c: { color: '#2ecc71', fontSize: 9, fontWeight: 'bold' },
            u: { color: '#ff4d4f', fontSize: 9, fontWeight: 'bold' }
          }
        },
        data: unclearedData
      }
    ]
  };

  return (
    <div className="panel" style={panelStyle}>
      <style>{`
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .skeleton-clearance {
          background: linear-gradient(90deg, rgba(255,255,255,0.02) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.02) 75%);
          background-size: 200% 100%; animation: shimmer 2s infinite linear; border-radius: 8px;
        }
      `}</style>

      {/* Header Section - Identik dengan AvailabilityPanel */}
      <div style={{ ...headerStyle, marginBottom: '8px', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={iconBoxStyle}>
            <i className="bi bi-check2-circle text-info" style={{ fontSize: '1rem' }}></i>
          </div>
          <div>
            <h3 style={titleStyle}>CLEARANCE STATUS</h3>
          </div>
        </div>

        {!isLoading && (
          <div style={badgeStyle}>
            <span style={{ color: '#00ccff' }}>{grandTotal}</span> Total Events
          </div>
        )}
      </div>

      {/* Summary Boxes */}
      <div style={{ display: 'flex', gap: '10px', width: '100%', marginBottom: '12px' }}>
        {isLoading ? (
          <>
            <div className="skeleton-clearance" style={{ flex: 1, height: '52px' }} />
            <div className="skeleton-clearance" style={{ flex: 1, height: '52px' }} />
          </>
        ) : (
          <>
            <div style={glassBoxStyle}>
              <span style={{ fontSize: '9px', color: '#2ecc71', fontWeight: 'bold', textTransform: 'uppercase' }}>Cleared</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <span style={{ fontSize: '18px', color: '#fff', fontWeight: '900' }}>{totalCleared.toLocaleString()}</span>
                <span style={{ fontSize: '10px', color: '#2ecc71', fontWeight: 'bold' }}>{clearedPercent}%</span>
              </div>
            </div>
            <div style={glassBoxStyle}>
              <span style={{ fontSize: '9px', color: '#ff4d4f', fontWeight: 'bold', textTransform: 'uppercase' }}>Uncleared</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <span style={{ fontSize: '18px', color: '#fff', fontWeight: '900' }}>{totalUncleared.toLocaleString()}</span>
                <span style={{ fontSize: '10px', color: '#ff4d4f', fontWeight: 'bold' }}>{unclearedPercent}%</span>
              </div>
            </div>
          </>
        )}
      </div>

      <div style={{ flex: 1, width: '100%' }}>
        {isLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '10px 0' }}>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton-clearance" style={{ height: '30px', width: `${90 - (i * 5)}%` }} />
            ))}
          </div>
        ) : (
          <ReactECharts option={option} style={{ height: '100%' }} notMerge={true} />
        )}
      </div>
    </div>
  );
}

// STYLES - DISAMAKAN DENGAN AVAILABILITY PANEL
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

const headerStyle = { 
  display: 'flex', 
  justifyContent: 'space-between', 
  alignItems: 'center' 
};

const titleStyle = { 
  fontSize: '16px', 
  color: '#e0e0e0', 
  fontWeight: '780', 
  margin: 0, 
  lineHeight: '1.2', 
  letterSpacing: '-0.5px', 
  fontFamily: "'Inter', 'Segoe UI', Roboto, sans-serif" 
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
  fontSize: '10px',             // Sedikit lebih kecil agar muat
  padding: '4px 12px',
  borderRadius: '20px',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.1)',
  color: '#90a4ae',
  fontWeight: '600',
  letterSpacing: '0.5px'
};

const glassBoxStyle = {
  flex: 1, 
  background: 'rgba(255, 255, 255, 0.03)', 
  backdropFilter: 'blur(10px)', 
  border: '1px solid rgba(255, 255, 255, 0.05)', 
  borderRadius: '8px', 
  padding: '8px 12px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center'
};
