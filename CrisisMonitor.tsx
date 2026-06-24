import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { AlertTriangle, Globe, Ship, Compass, ArrowUpRight, Flame, ShieldAlert, Sparkles, Plus, Trash2 } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

interface GlobalRisk {
  id: number;
  title: string;
  riskLevel: string;
  affectedRegions: string;
  expectedDelays: string;
  recommendedActions: string;
  impactPercentage: number;
}

export const CrisisMonitor: React.FC = () => {
  const [risks, setRisks] = useState<GlobalRisk[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states for creating custom risk manifests
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [riskLevel, setRiskLevel] = useState('HIGH');
  const [affectedRegions, setAffectedRegions] = useState('');
  const [expectedDelays, setExpectedDelays] = useState('');
  const [recommendedActions, setRecommendedActions] = useState('');
  const [impactPercentage, setImpactPercentage] = useState(50);

  const currentUser = api.getCurrentUser();
  const canModify = currentUser?.role === 'SUPER_ADMIN' || currentUser?.role === 'OPERATIONS_MANAGER';

  const loadRisks = async () => {
    setLoading(true);
    try {
      const data = await api.getRisks();
      setRisks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRisks();
  }, []);

  const handleCreateRisk = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createRisk({
        title,
        riskLevel,
        affectedRegions,
        expectedDelays,
        recommendedActions,
        impactPercentage: Number(impactPercentage)
      });
      setShowForm(false);
      resetForm();
      loadRisks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteRisk = async (id: number) => {
    if (!window.confirm("Confirm deletion of risk manifest?")) return;
    try {
      await api.deleteRisk(id);
      loadRisks();
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setTitle('');
    setRiskLevel('HIGH');
    setAffectedRegions('');
    setExpectedDelays('');
    setRecommendedActions('');
    setImpactPercentage(50);
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'CRITICAL': return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
      case 'HIGH': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'MEDIUM': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/20';
    }
  };

  // Trade intelligence index mock data
  const marketIndices = [
    { label: "Bunker Fuel (MGO Index)", value: "₹784.50 / Metric Ton", change: "+4.2% MoM", isUp: true, detail: "Fuel Price Impact: Fleet surcharge index adjusted to 11.2%" },
    { label: "Ocean Freight rate (Drewry)", value: "₹3,420 / 40ft Container", change: "+12.8% MoM", isUp: true, detail: "Slot capacity constraints on East-West trade lanes" },
    { label: "Singapore Port Delay Index", value: "2.4 Days Average Berth wait", change: "+1.2 Days MoM", isUp: true, detail: "High yard density causing feeder service queue delays" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-rose-100 to-indigo-200 bg-clip-text text-transparent">
            Global Shipment Crisis Control
          </h2>
          <p className="text-sm text-slate-400">Supervise maritime congestions, fuel intelligence indices, and emergency routing protocols</p>
        </div>
        {canModify && (
          <button
            onClick={() => { resetForm(); setShowForm(true); }}
            className="py-2.5 px-4 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-rose-600/20 flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            Log Crisis Manifest
          </button>
        )}
      </div>

      {/* Market intelligence widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {marketIndices.map((idx, index) => (
          <div key={index} className="glass-panel rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl" />
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">{idx.label}</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-lg font-bold text-white tracking-tight">{idx.value}</span>
              <span className={`text-xs font-bold ${idx.isUp ? 'text-rose-400' : 'text-emerald-400'} flex items-center`}>
                <ArrowUpRight className="w-4 h-4" /> {idx.change}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-2 font-medium border-t border-slate-800 pt-1.5">{idx.detail}</p>
          </div>
        ))}
      </div>

      {/* Main Crisis Manifests Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risks Cards List */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-rose-400" />
            Active Global Disruptions
          </h3>
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="border-4 border-indigo-500/20 border-t-indigo-500 w-8 h-8 rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-4">
              {risks.map((r) => (
                <div key={r.id} className="glass-panel rounded-2xl p-5 flex flex-col justify-between border-l-4 border-l-rose-500/60 relative overflow-hidden">
                  <div className="flex justify-between items-start w-full">
                    <div className="space-y-1">
                      <h4 className="text-base font-bold text-white">{r.title}</h4>
                      <span className="text-xs text-indigo-300 font-semibold uppercase tracking-wider block">Regions: {r.affectedRegions}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold border uppercase tracking-widest ${getRiskColor(r.riskLevel)}`}>
                        {r.riskLevel}
                      </span>
                      {canModify && (
                        <button
                          onClick={() => handleDeleteRisk(r.id)}
                          className="p-1 text-slate-500 hover:text-rose-400 transition-all rounded hover:bg-slate-900"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-3 border-t border-slate-850 text-xs">
                    <div>
                      <span className="text-slate-400 block mb-0.5">Expected Dispatch Delay</span>
                      <span className="font-bold text-slate-200">{r.expectedDelays}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-0.5">Disruption Threat Severity Index</span>
                      <span className="font-bold text-rose-400">{r.impactPercentage}% Capacity Impact</span>
                    </div>
                  </div>

                  <div className="mt-3 bg-slate-900/60 p-3 border border-slate-800 rounded-xl">
                    <span className="text-[10px] uppercase font-bold text-indigo-400 block tracking-wider mb-1">Emergency Routing Policy</span>
                    <p className="text-xs text-slate-300 leading-relaxed font-semibold">{r.recommendedActions}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Global Risk Impact Index Chart */}
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500" />
            Threat Severity Indices
          </h3>
          <div className="h-80 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={risks} layout="vertical" margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" stroke="#94a3b8" domain={[0, 100]} />
                <YAxis dataKey="title" type="category" stroke="#94a3b8" width={80} tickFormatter={(v) => v.substring(0, 10) + '...'} />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }} />
                <Bar dataKey="impactPercentage" name="Threat Index %" fill="#ef4444" radius={[0, 4, 4, 0]}>
                  {risks.map((entry, index) => {
                    const colors = entry.riskLevel === 'CRITICAL' ? '#f43f5e' : '#f59e0b';
                    return <Cell key={`cell-${index}`} fill={colors} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Create Risk Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg glass-panel glass-card-glow rounded-2xl p-6 relative">
            <h3 className="text-lg font-bold text-white mb-4">Log Crisis Manifest</h3>
            <form onSubmit={handleCreateRisk} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Disruption Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                  placeholder="e.g. Suez Canal Congestion"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Threat Level</label>
                  <select
                    value={riskLevel}
                    onChange={(e) => setRiskLevel(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-sm"
                  >
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                    <option value="CRITICAL">CRITICAL</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Expected Delays</label>
                  <input
                    type="text"
                    required
                    value={expectedDelays}
                    onChange={(e) => setExpectedDelays(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                    placeholder="e.g. 5-7 Days"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Affected Regions</label>
                  <input
                    type="text"
                    required
                    value={affectedRegions}
                    onChange={(e) => setAffectedRegions(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                    placeholder="e.g. Suez Canal Corridor"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Capacity Impact %</label>
                  <input
                    type="number"
                    required
                    min={0}
                    max={100}
                    value={impactPercentage}
                    onChange={(e) => setImpactPercentage(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Routing Directives</label>
                <textarea
                  required
                  rows={3}
                  value={recommendedActions}
                  onChange={(e) => setRecommendedActions(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                  placeholder="Record re-routing coordinates and logistics buffers..."
                />
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-850 rounded-xl text-slate-400 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-xl text-sm shadow-md"
                >
                  Publish Manifest
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
