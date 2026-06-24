import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { 
  TrendingUp, 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  AlertTriangle, 
  Smile, 
  Activity, 
  Percent, 
  Briefcase 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export const ExecutiveOverview: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [trend, setTrend] = useState<any[]>([]);
  const [sectors, setSectors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsData = await api.getStats();
        const trendData = await api.getRevenueTrend();
        const sectorData = await api.getSectorPerformance();
        
        setStats(statsData);
        setTrend(trendData);
        setSectors(sectorData);
      } catch (err) {
        console.error("Error loading dashboard data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="border-4 border-indigo-500/20 border-t-indigo-500 w-12 h-12 rounded-full animate-spin" />
      </div>
    );
  }

  const kpis = [
    { label: 'Total Orders', value: stats.totalOrders, icon: Package, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
    { label: 'Active Shipments', value: stats.activeShipments, icon: Truck, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { label: 'Delivered Orders', value: stats.deliveredOrders, icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'Pending Deliveries', value: stats.pendingDeliveries, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { label: 'Active Cash Routes', value: stats.activeCashRoutes, icon: ShieldAlertIcon, color: 'text-rose-400', bg: 'bg-rose-500/10' },
    { label: 'Total Cash Transport', value: `₹${stats.totalCashDelivered.toLocaleString()}`, icon: Briefcase, color: 'text-indigo-300', bg: 'bg-indigo-500/15' },
    { label: 'Revenue', value: `₹${stats.revenue.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'Net Profit', value: `₹${stats.profit.toLocaleString()}`, icon: TrendingUp, color: 'text-teal-400', bg: 'bg-teal-500/10' },
    { label: 'Cancellations Loss', value: `₹${stats.loss.toLocaleString()}`, icon: AlertTriangle, color: 'text-rose-400', bg: 'bg-rose-500/10' },
    { label: 'CSAT Rating', value: `${stats.satisfaction.toFixed(1)} / 5.0`, icon: Smile, color: 'text-cyan-300', bg: 'bg-cyan-500/15' },
  ];

  const sectorColors = ['#6366f1', '#06b6d4', '#10b981'];

  return (
    <div className="space-y-6">
      {/* Page Title & Status Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-indigo-100 to-cyan-200 bg-clip-text text-transparent">
            Executive Control Tower
          </h2>
          <p className="text-sm text-slate-400">Real-time enterprise business intelligence overview</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900/60 border border-emerald-500/30 rounded-lg text-emerald-400 text-xs font-semibold">
          <Activity className="w-4 h-4 animate-pulse" />
          Live Logistics Networks Online
        </div>
      </div>

      {/* Banner Graphics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 glass-panel rounded-2xl overflow-hidden relative min-h-[180px] flex items-center p-6 border border-indigo-500/10">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent z-10" />
          <img 
            src="/logistics_banner.png" 
            alt="Global Logistics Network" 
            className="absolute right-0 top-0 h-full w-2/3 object-cover opacity-40 md:opacity-75 pointer-events-none"
          />
          <div className="relative z-20 max-w-lg space-y-2">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">System Manifest Status</span>
            <h3 className="text-xl font-bold text-white tracking-tight">Madras Cargo Operations Hub</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-semibold">
              Real-time synchronization logs indicate all maritime containers, regional trucking carriers, and secure cash transports are reporting operational.
            </p>
          </div>
        </div>

        <div className="glass-panel rounded-2xl overflow-hidden relative flex items-center p-6 border border-cyan-500/10">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent z-10" />
          <img 
            src="/fleet_management.png" 
            alt="Fleet Distribution" 
            className="absolute right-0 top-0 h-full w-2/3 object-cover opacity-40 md:opacity-75 pointer-events-none"
          />
          <div className="relative z-20 space-y-1">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full">Fleet Telemetry</span>
            <h3 className="text-lg font-bold text-white">Smart Distribution</h3>
            <p className="text-[11px] text-slate-300 font-semibold leading-relaxed">
              Consolidated routing reports dispatch queues are cleared. Fuel index surcharge is locked at 11.2%.
            </p>
          </div>
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="glass-panel glass-panel-hover rounded-xl p-4 flex flex-col justify-between min-h-[110px]">
            <div className="flex justify-between items-start">
              <span className="text-xs font-medium text-slate-400 tracking-wide leading-tight">{kpi.label}</span>
              <div className={`p-2 rounded-lg ${kpi.bg}`}>
                <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
              </div>
            </div>
            <div className="mt-2">
              <span className="text-xl font-bold text-white tracking-tight">{kpi.value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend Area Chart */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
          <h3 className="text-base font-bold text-white mb-4">Revenue & Operations Trend</h3>
          <div className="h-80 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '0.75rem', color: '#fff' }}
                />
                <Legend wrapperStyle={{ paddingTop: 10 }} />
                <Area type="monotone" dataKey="revenue" name="Total Revenue (₹)" stroke="#6366f1" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
                <Area type="monotone" dataKey="expense" name="Operational Cost (₹)" stroke="#06b6d4" fillOpacity={1} fill="url(#colorExpense)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sector Performance Distribution Bar Chart */}
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
          <h3 className="text-base font-bold text-white mb-4">Sector Revenue Contribution</h3>
          <div className="h-80 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectors} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="sector" stroke="#94a3b8" tickFormatter={(v) => v.split(' ')[0]} />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '0.75rem', color: '#fff' }}
                />
                <Bar dataKey="revenue" name="Revenue (₹)" fill="#6366f1" radius={[4, 4, 0, 0]}>
                  {sectors.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={sectorColors[index % sectorColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Dynamic Growth Indices */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-indigo-500/10 rounded-xl">
            <Percent className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">Gross Profit Margin</span>
            <span className="text-lg font-bold text-white">31.2%</span>
            <span className="text-xs text-emerald-400 block mt-0.5">↑ 2.4% from Q1 average</span>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-cyan-500/10 rounded-xl">
            <TrendingUp className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">Business Growth Index</span>
            <span className="text-lg font-bold text-white">108.4 Index Points</span>
            <span className="text-xs text-emerald-400 block mt-0.5">↑ 5.2% MoM growth trend</span>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 rounded-xl">
            <CheckCircle className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">On-Time Delivery Rate</span>
            <span className="text-lg font-bold text-white">96.4%</span>
            <span className="text-xs text-emerald-400 block mt-0.5">↑ SLA targets successfully met</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper SVG Icon inside file
const ShieldAlertIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
  </svg>
);
