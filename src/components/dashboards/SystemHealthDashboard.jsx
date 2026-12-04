import React, { useEffect, useState } from 'react';
import {
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  Bell,
  Server,
  Pause,
  Play,
  Check,
  Download,
  Pin,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { SYSTEM_HEALTH_DATA } from '../../data/demoData';
import { orderDashboardSections } from '../../registry/componentRegistry';
import { downloadReportFromBackend } from '../../services/api';

export default function SystemHealthDashboard({
  activeTab,
  actionFirst,
  data,
  componentConfig,
  pinnedComponents,
}) {
  const source = data || SYSTEM_HEALTH_DATA;
  const [liveStream, setLiveStream] = useState(true);
  const [series, setSeries] = useState(source.telemetrySeries);
  const [ackAlerts, setAckAlerts] = useState({});
  const [exportNotice, setExportNotice] = useState('');

  useEffect(() => {
    if (data?.telemetrySeries) {
      setSeries(data.telemetrySeries);
    }
  }, [data]);

  useEffect(() => {
    if (!liveStream) return undefined;
    const timer = setInterval(() => {
      setSeries((prev) => {
        const last = prev[prev.length - 1];
        const nextCpu = Math.max(38, Math.min(86, Math.round(last.cpu + (Math.random() * 10 - 5))));
        const nextMem = Math.max(52, Math.min(82, Math.round(last.memory + (Math.random() * 4 - 2))));
        const nextNet = Math.max(360, Math.min(820, Math.round(last.network + (Math.random() * 70 - 35))));
        const now = new Date();
        const label = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
        return [...prev.slice(1), { time: label, cpu: nextCpu, memory: nextMem, network: nextNet }];
      });
    }, 2600);
    return () => clearInterval(timer);
  }, [liveStream]);

  const latest = series[series.length - 1];

  const handleExport = async (format) => {
    try {
      const filename = await downloadReportFromBackend({
        intent: 'SYSTEM_HEALTH',
        format,
      });
      setExportNotice(`Downloaded ${filename}`);
      setTimeout(() => setExportNotice(''), 3500);
    } catch {
      setExportNotice('Export failed — verify backend connection.');
    }
  };

  const alertsCard = (isPinned) => (
    <div className="cyber-card-static" style={{ padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Bell size={17} className="text-orange" />
          <h4 style={{ fontSize: '1.04rem' }}>Active Alerts</h4>
          {isPinned && (
            <span className="badge badge-orange">
              <Pin size={11} />
              PINNED P0
            </span>
          )}
        </div>
        <span className="badge badge-orange">
          {source.activeAlerts.filter((a) => !ackAlerts[a.id]).length} unacknowledged
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {source.activeAlerts.map((alert) => {
          const ack = Boolean(ackAlerts[alert.id]);
          return (
            <div
              key={alert.id}
              style={{
                padding: 13,
                borderRadius: 11,
                background: ack ? 'rgba(16, 185, 129, 0.08)' : 'var(--bg-surface)',
                border: `1px solid ${ack ? 'rgba(16, 185, 129, 0.38)' : 'rgba(245, 158, 11, 0.35)'}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                  <span className={`badge ${alert.severity === 'Warning' ? 'badge-amber' : 'badge-cyan'}`}>
                    {alert.severity}
                  </span>
                  <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-strong)' }}>
                    {alert.service}
                  </span>
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {alert.time}
                  </span>
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{alert.message}</div>
              </div>

              <button
                type="button"
                onClick={() => setAckAlerts((prev) => ({ ...prev, [alert.id]: true }))}
                disabled={ack}
                className={`btn btn-sm ${ack ? 'btn-secondary' : 'btn-orange'}`}
              >
                <Check size={14} />
                {ack ? 'Acknowledged' : 'Acknowledge'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );

  const serverMonitoringSection = (isPinned) => (
    <div className="cyber-card-static" style={{ padding: 20 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 14,
          flexWrap: 'wrap',
          marginBottom: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Activity size={19} className="text-cyan" />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h4 style={{ fontSize: '1.1rem' }}>Overall System Health & Server Status</h4>
              {isPinned && (
                <span className="badge badge-orange">
                  <Pin size={11} />
                  PINNED P0
                </span>
              )}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Real-time simulated cluster telemetry across 3 global availability zones
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {exportNotice && (
            <span className="mono" style={{ fontSize: '0.74rem', color: '#34d399' }}>
              {exportNotice}
            </span>
          )}
          <span className="badge badge-emerald">
            <span className="live-dot" />
            SLA {source.overview.sla}
          </span>
          <span className="badge badge-cyan">Nodes {source.overview.activeNodes}</span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setLiveStream((v) => !v)}
          >
            {liveStream ? <Pause size={13} /> : <Play size={13} />}
            {liveStream ? 'Pause Telemetry' : 'Resume Telemetry'}
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleExport('csv')}>
            <Download size={13} />
            CSV
          </button>
          <button type="button" className="btn btn-orange btn-sm" onClick={() => handleExport('pdf')}>
            <Download size={13} />
            PDF
          </button>
        </div>
      </div>

      <div className="grid-3" style={{ gap: 12 }}>
        {source.regions.map((reg) => (
          <div
            key={reg.name}
            style={{
              padding: '12px 14px',
              borderRadius: 12,
              background: 'var(--bg-surface)',
              border: `1px solid ${
                reg.status === 'Healthy' ? 'rgba(34, 211, 238, 0.25)' : 'rgba(249, 115, 22, 0.4)'
              }`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                {reg.name}
              </div>
              <div style={{ fontSize: '0.76rem', color: reg.status === 'Healthy' ? '#34d399' : 'var(--orange-soft)' }}>
                {reg.status}
              </div>
            </div>
            <div className="mono" style={{ textAlign: 'right', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
              <div>CPU {reg.cpu}% • MEM {reg.mem}%</div>
              <div style={{ color: 'var(--cyan)' }}>Latency {reg.latency}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const computeGridSection = (isPinned) => (
    <div className="grid-12">
      <div className="col-span-6 cyber-card-static" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Cpu size={18} className="text-cyan" />
            <h4 style={{ fontSize: '1.05rem' }}>CPU Usage</h4>
            {isPinned && (
              <span className="badge badge-orange">
                <Pin size={11} />
                PINNED
              </span>
            )}
          </div>
          <span className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--cyan)' }}>
            {latest.cpu}%
          </span>
        </div>
        <div style={{ width: '100%', height: 210 }}>
          <ResponsiveContainer>
            <AreaChart data={series}>
              <defs>
                <linearGradient id="cpuGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="time" stroke="#8494ad" fontSize={11} />
              <YAxis domain={[0, 100]} stroke="#8494ad" fontSize={11} />
              <Tooltip
                contentStyle={{
                  background: '#09101d',
                  border: '1px solid rgba(34,211,238,0.35)',
                  borderRadius: 10,
                  color: '#f8fafc',
                }}
              />
              <Area type="monotone" dataKey="cpu" name="CPU %" stroke="#22d3ee" fill="url(#cpuGrad)" strokeWidth={2.2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="col-span-6 cyber-card-static" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <HardDrive size={18} style={{ color: '#60a5fa' }} />
            <h4 style={{ fontSize: '1.05rem' }}>Memory Usage</h4>
          </div>
          <span className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#60a5fa' }}>
            {latest.memory}%
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 14 }}>
          {source.memoryBreakdown.map((mem) => (
            <div key={mem.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 4 }}>
                <span>{mem.label}</span>
                <span className="mono" style={{ color: 'var(--text-muted)' }}>
                  {mem.value} ({mem.percent}%)
                </span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${mem.percent}%`, background: mem.color }} />
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            padding: '10px 12px',
            borderRadius: 10,
            background: 'var(--bg-surface)',
            border: '1px solid rgba(59, 130, 246, 0.24)',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.82rem',
          }}
        >
          <span style={{ color: 'var(--text-secondary)' }}>Swap Saturation</span>
          <span className="mono text-cyan">1.2% (Healthy)</span>
        </div>
      </div>
    </div>
  );

  const networkSection = (isPinned) => (
    <div className="cyber-card-static" style={{ padding: 20 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Wifi size={18} className="text-cyan" />
          <h4 style={{ fontSize: '1.05rem' }}>Network Utilization & Throughput</h4>
          {isPinned && (
            <span className="badge badge-orange">
              <Pin size={11} />
              PINNED P0
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <span className="badge badge-cyan">Throughput: {latest.network} Mbps</span>
          <span className="badge badge-blue">p95 Latency: {source.overview.p95Latency}</span>
          <span className="badge badge-emerald">Packet Loss: {source.overview.packetLoss}</span>
        </div>
      </div>
      <div style={{ width: '100%', height: 175 }}>
        <ResponsiveContainer>
          <AreaChart data={series}>
            <defs>
              <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
            <XAxis dataKey="time" stroke="#8494ad" fontSize={11} />
            <YAxis stroke="#8494ad" fontSize={11} />
            <Tooltip
              contentStyle={{
                background: '#09101d',
                border: '1px solid rgba(59,130,246,0.4)',
                borderRadius: 10,
                color: '#f8fafc',
              }}
            />
            <Area type="monotone" dataKey="network" name="Mbps" stroke="#3b82f6" fill="url(#netGrad)" strokeWidth={2.2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  const alertsAndServicesSection = (isPinned) => (
    <div className="grid-12">
      <div className="col-span-6">{alertsCard(isPinned)}</div>
      <div className="col-span-6 cyber-card-static" style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <Server size={17} className="text-cyan" />
          <h4 style={{ fontSize: '1.04rem' }}>Performance Trends & Service Load</h4>
        </div>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Microservice</th>
                <th>Throughput</th>
                <th>Latency</th>
                <th>Saturation</th>
                <th>State</th>
              </tr>
            </thead>
            <tbody>
              {source.servicesPerf.map((srv) => (
                <tr key={srv.service}>
                  <td style={{ fontWeight: 600, color: 'var(--text-strong)' }}>{srv.service}</td>
                  <td className="mono">{srv.rps}</td>
                  <td className="mono text-cyan">{srv.latency}</td>
                  <td className="mono">{srv.saturation}</td>
                  <td>
                    <span className={`badge ${srv.state === 'Optimal' ? 'badge-emerald' : 'badge-amber'}`}>
                      {srv.state}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const sections = [
    {
      id: 'server_monitoring',
      show: true,
      render: (isPinned) => serverMonitoringSection(isPinned),
    },
    {
      id: 'cpu_usage',
      show: activeTab === 'all' || activeTab === 'compute',
      render: (isPinned) => computeGridSection(isPinned),
    },
    {
      id: 'network_status',
      show: activeTab === 'all' || activeTab === 'network',
      render: (isPinned) => networkSection(isPinned),
    },
    {
      id: 'active_alerts',
      show: activeTab === 'all' || activeTab === 'alerts',
      render: (isPinned) => alertsAndServicesSection(isPinned),
    },
  ];

  const effectivePinned = actionFirst
    ? Array.from(new Set([...(pinnedComponents || []), 'active_alerts']))
    : pinnedComponents;

  const ordered = orderDashboardSections(sections, componentConfig, effectivePinned);

  return (
    <div className="animate-morph" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {ordered
        .filter((s) => s.show)
        .map((s) => (
          <React.Fragment key={s.id}>{s.render(s.isPinned)}</React.Fragment>
        ))}
    </div>
  );
}
