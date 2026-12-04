import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  GitCommit,
  RefreshCw,
  Search,
  ShieldAlert,
  Clock,
  Wrench,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { FAILED_TRANSACTIONS_DATA } from '../../data/demoData';

export default function FailedTransactionsDashboard({ activeTab, actionFirst, data }) {
  const source = data || FAILED_TRANSACTIONS_DATA;
  const [dateFilter, setDateFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTxn, setSelectedTxn] = useState(source.transactions[0]);
  const [appliedActions, setAppliedActions] = useState({});

  const filteredTxns = source.transactions.filter((txn) => {
    const matchDate = dateFilter === 'ALL' || (txn.date || 'Today') === dateFilter;
    const matchStatus = statusFilter === 'ALL' || txn.status === statusFilter;
    const matchCategory = categoryFilter === 'ALL' || (txn.category || txn.gateway) === categoryFilter;
    const q = searchTerm.trim().toLowerCase();
    const matchSearch =
      !q ||
      txn.id.toLowerCase().includes(q) ||
      txn.merchant.toLowerCase().includes(q) ||
      txn.code.toLowerCase().includes(q);
    return matchDate && matchStatus && matchCategory && matchSearch;
  });

  const handleApplyAction = (id) => {
    setAppliedActions((prev) => ({ ...prev, [id]: true }));
  };

  const resolutionPanel = (
    <div className="cyber-card-static" style={{ padding: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Wrench size={17} className="text-orange" />
          <h4 style={{ fontSize: '1.05rem' }}>Resolution Suggestions</h4>
        </div>
        <span className="badge badge-orange">ACTIONABLE CONTROLS</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12 }}>
        {source.resolutions.map((res) => {
          const done = Boolean(appliedActions[res.id]);
          return (
            <div
              key={res.id}
              style={{
                padding: 14,
                borderRadius: 12,
                background: done ? 'rgba(16, 185, 129, 0.1)' : 'rgba(6, 10, 18, 0.85)',
                border: `1px solid ${done ? 'rgba(16, 185, 129, 0.45)' : 'rgba(56, 189, 248, 0.22)'}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 4 }}>{res.title}</div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>{res.impact}</div>
              </div>
              <button
                type="button"
                disabled={done}
                onClick={() => handleApplyAction(res.id)}
                className={`btn btn-sm ${done ? 'btn-secondary' : 'btn-primary'}`}
                style={{ width: '100%' }}
              >
                {done ? (
                  <>
                    <CheckCircle2 size={14} style={{ color: '#34d399' }} />
                    Simulated Action Executed
                  </>
                ) : (
                  <>
                    <RefreshCw size={14} />
                    {res.buttonText}
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="animate-morph" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* If user feedback triggered actionFirst, promote Resolution Controls to very top */}
      {actionFirst && resolutionPanel}

      {/* P2 Summary Strip: Transaction Statistics */}
      <div className="grid-4">
        {source.stats.map((stat) => (
          <div key={stat.label} className="cyber-card-static" style={{ padding: 18 }}>
            <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginBottom: 6 }}>
              {stat.label.toUpperCase()}
            </div>
            <div style={{ fontSize: '1.65rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
              {stat.value}
            </div>
            <div
              className="mono"
              style={{
                fontSize: '0.76rem',
                marginTop: 4,
                color:
                  stat.tone === 'rose'
                    ? '#fb7185'
                    : stat.tone === 'orange'
                    ? 'var(--orange-soft)'
                    : stat.tone === 'amber'
                    ? '#fbbf24'
                    : 'var(--cyan)',
              }}
            >
              {stat.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Main Split-Pane Forensics */}
      <div className="grid-12">
        {/* Left: Failed Transactions Table (7 cols) */}
        {(activeTab === 'all' || activeTab === 'resolution') && (
          <div className="col-span-7 cyber-card-static" style={{ padding: 20 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                flexWrap: 'wrap',
                marginBottom: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldAlert size={18} style={{ color: '#fb7185' }} />
                <h4 style={{ fontSize: '1.08rem' }}>Failed Transactions</h4>
                <span className="badge badge-rose">{filteredTxns.length} shown</span>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <div style={{ position: 'relative' }}>
                  <Search
                    size={14}
                    style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-muted)' }}
                  />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search ID, merchant, code..."
                    className="cyber-input"
                    style={{ padding: '7px 10px 7px 30px', fontSize: '0.82rem', width: 228 }}
                  />
                </div>
                <select
                  aria-label="Filter by date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="cyber-input"
                  style={{ padding: '7px 10px', fontSize: '0.82rem', width: 'auto' }}
                >
                  <option value="ALL">All Dates</option>
                  <option value="Today">Today</option>
                  <option value="Yesterday">Yesterday</option>
                </select>
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="cyber-input"
                  style={{ padding: '7px 10px', fontSize: '0.82rem', width: 'auto' }}
                >
                  <option value="ALL">All Statuses</option>
                  <option value="Failed">Failed</option>
                  <option value="Retrying">Retrying</option>
                  <option value="Settled">Settled</option>
                </select>
                <select
                  aria-label="Filter by category"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="cyber-input"
                  style={{ padding: '7px 10px', fontSize: '0.82rem', width: 'auto' }}
                >
                  <option value="ALL">All Categories</option>
                  <option value="Gateway Timeout">Gateway Timeout</option>
                  <option value="Authentication">Authentication</option>
                  <option value="Security / Config">Security / Config</option>
                  <option value="Card Issuer">Card Issuer</option>
                </select>
              </div>
            </div>

            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Txn ID</th>
                    <th>Merchant</th>
                    <th>Amount</th>
                    <th>Gateway</th>
                    <th>Error Code</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTxns.map((txn) => {
                    const isSel = selectedTxn.id === txn.id;
                    return (
                      <tr
                        key={txn.id}
                        onClick={() => setSelectedTxn(txn)}
                        className={`clickable-row ${isSel ? 'selected-row' : ''}`}
                      >
                        <td className="mono" style={{ color: 'var(--cyan)', fontWeight: 600 }}>
                          {txn.id}
                        </td>
                        <td>{txn.merchant}</td>
                        <td style={{ fontWeight: 600, color: '#fff' }}>{txn.amount}</td>
                        <td className="mono" style={{ fontSize: '0.78rem' }}>{txn.gateway}</td>
                        <td className="mono" style={{ fontSize: '0.76rem', color: '#fda4af' }}>
                          {txn.code}
                        </td>
                        <td>
                          <span className={`badge ${txn.status === 'Retrying' ? 'badge-amber' : 'badge-rose'}`}>
                            {txn.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop: 10, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Tip: Click any failed transaction row to inspect its bound Root Cause trace.
            </div>
          </div>
        )}

        {/* Right: Root Cause Analysis Bound Inspector (5 cols or 12 if tab focused) */}
        <div
          className={activeTab === 'root_cause' ? 'col-span-12 cyber-card-static' : 'col-span-5 cyber-card-static'}
          style={{ padding: 20 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertCircle size={18} className="text-orange" />
              <h4 style={{ fontSize: '1.08rem' }}>Root Cause Analysis</h4>
            </div>
            <span className="badge badge-cyan">{selectedTxn.id}</span>
          </div>

          <div
            style={{
              padding: 14,
              borderRadius: 12,
              background: 'rgba(5, 8, 15, 0.88)',
              border: '1px solid rgba(244, 63, 94, 0.35)',
              marginBottom: 14,
            }}
          >
            <div style={{ fontWeight: 700, color: '#fda4af', marginBottom: 4 }}>
              {selectedTxn.cause} ({selectedTxn.code})
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
              {selectedTxn.impact}
            </div>
            <div
              className="mono"
              style={{
                fontSize: '0.74rem',
                padding: '9px 11px',
                borderRadius: 8,
                background: 'rgba(15, 23, 42, 0.9)',
                color: '#67e8f9',
                overflowX: 'auto',
              }}
            >
              {selectedTxn.trace}
            </div>
          </div>

          <div style={{ marginBottom: 10, fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            Failure Distribution by Root Cause
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {source.rootCauses.map((rc) => (
              <div key={rc.cause}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 4 }}>
                  <span>{rc.cause}</span>
                  <span className="mono" style={{ color: 'var(--text-muted)' }}>
                    {rc.count} txns ({rc.share}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${rc.share}%`, background: rc.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resolution Controls (default position) */}
      {!actionFirst && (activeTab === 'all' || activeTab === 'resolution') && resolutionPanel}

      {/* Bottom Row: Hourly Failures Chart + Related Events + Recent Transaction History */}
      {(activeTab === 'all' || activeTab === 'events') && (
        <div className="grid-12">
          <div className="col-span-4 cyber-card-static" style={{ padding: 20 }}>
            <h4 style={{ fontSize: '1rem', marginBottom: 12 }}>Hourly Failure vs Recovery</h4>
            <div style={{ width: '100%', height: 195 }}>
              <ResponsiveContainer>
                <BarChart data={source.hourlyChart}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="hour" stroke="#8494ad" fontSize={11} />
                  <YAxis stroke="#8494ad" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      background: '#09101d',
                      border: '1px solid rgba(34,211,238,0.35)',
                      borderRadius: 10,
                      color: '#f8fafc',
                    }}
                  />
                  <Bar dataKey="failed" name="Failed" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="recovered" name="Recovered" fill="#22d3ee" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="col-span-4 cyber-card-static" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <GitCommit size={17} className="text-cyan" />
              <h4 style={{ fontSize: '1rem' }}>Related Events</h4>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {source.relatedEvents.map((ev) => (
                <div
                  key={`${ev.time}-${ev.type}`}
                  style={{
                    padding: '9px 11px',
                    borderRadius: 9,
                    background: 'rgba(6, 10, 18, 0.78)',
                    borderLeft: '3px solid var(--cyan)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                    <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--orange-soft)' }}>
                      {ev.type}
                    </span>
                    <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {ev.time}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{ev.text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-4 cyber-card-static" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Clock size={17} className="text-cyan" />
              <h4 style={{ fontSize: '1rem' }}>Recent Transaction History</h4>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {source.recentHistory.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: 'rgba(6, 10, 18, 0.75)',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.merchant}</div>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {item.id} • {item.time}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{item.amount}</div>
                    <span
                      className={`mono`}
                      style={{
                        fontSize: '0.72rem',
                        color: item.status === 'Settled' ? '#34d399' : '#fb7185',
                      }}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
