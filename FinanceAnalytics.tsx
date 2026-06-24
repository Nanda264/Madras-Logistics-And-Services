import React, { useState } from 'react';
import { DollarSign, TrendingUp, Percent, ArrowUpRight, ArrowDownRight, Award } from 'lucide-react';
import { 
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
  Cell,
  LineChart,
  Line
} from 'recharts';

export const FinanceAnalytics: React.FC = () => {
  const [activeSector, setActiveSector] = useState<'logistics' | 'banking' | 'shipping'>('logistics');

  // Sector specific P&L Data
  const sectorData = {
    logistics: {
      title: "Logistics Delivery P&L Manifest",
      revenue: 48500,
      expenses: 34900,
      profit: 13600,
      loss: 1800, // cancellaton/damage losses
      margin: 28,
      items: [
        { category: "Interstate Fleet Operations", revenue: 28000, cost: 19500, margin: 30 },
        { category: "Last-Mile Distribution", revenue: 12500, cost: 9800, margin: 21 },
        { category: "Corporate Dispatch Contracts", revenue: 8000, cost: 5600, margin: 30 }
      ],
      breakdown: [
        { name: "Fuel & Energy", amount: 12400, percentage: 35 },
        { name: "Driver Salaries & Bonuses", amount: 10800, percentage: 31 },
        { name: "Fleet Maintenance & Tyres", amount: 5900, percentage: 17 },
        { name: "Highway Tolls & Permits", amount: 3200, percentage: 9 },
        { name: "Cargo Liability Insurance", amount: 2600, percentage: 8 }
      ]
    },
    banking: {
      title: "Banking Secure Logistics P&L Manifest",
      revenue: 35000,
      expenses: 22750,
      profit: 12250,
      loss: 0,
      margin: 35,
      items: [
        { category: "Secure Cash Movement (CIT)", revenue: 21000, cost: 13200, margin: 37 },
        { category: "ATM Replenishment Logistics", revenue: 9500, cost: 6500, margin: 31 },
        { category: "Bank Vault Custody Fees", revenue: 4500, cost: 3050, margin: 32 }
      ],
      breakdown: [
        { name: "Security Escort Guard Payroll", amount: 8900, percentage: 39 },
        { name: "Armored Vehicle Maintenance", amount: 4800, percentage: 21 },
        { name: "Fuel & Dispatch Routers", amount: 3900, percentage: 17 },
        { name: "Vault Operations & Insurance", amount: 2950, percentage: 13 },
        { name: "Compliance & Audit Licensing", amount: 2200, percentage: 10 }
      ]
    },
    shipping: {
      title: "International Shipping P&L Manifest",
      revenue: 52000,
      expenses: 40560,
      profit: 11440,
      loss: 4500,
      margin: 22,
      items: [
        { category: "FCL Container Shipping", revenue: 32000, cost: 24800, margin: 22 },
        { category: "LCL Freight Consolidation", revenue: 14000, cost: 11200, margin: 20 },
        { category: "Port Clearance & Drayage", revenue: 6000, cost: 4560, margin: 24 }
      ],
      breakdown: [
        { name: "Ocean Freight Slot Chartering", amount: 19800, percentage: 49 },
        { name: "Port Terminal Handling Fees", amount: 8500, percentage: 21 },
        { name: "Customs Brokering Operations", amount: 4900, percentage: 12 },
        { name: "Bunker Fuel Surcharges", amount: 4160, percentage: 10 },
        { name: "Marine Hull Transit Insurance", amount: 3200, percentage: 8 }
      ]
    }
  };

  const chartData = [
    { name: 'Logistics', Revenue: 48500, Expense: 34900, Profit: 13600 },
    { name: 'Banking CIT', Revenue: 35000, Expense: 22750, Profit: 12250 },
    { name: 'Ocean Shipping', Revenue: 52000, Expense: 40560, Profit: 11440 },
  ];

  const profitTrend = [
    { month: 'Jan', Logistics: 9500, Banking: 8400, Shipping: 7600 },
    { month: 'Feb', Logistics: 11200, Banking: 9100, Shipping: 8200 },
    { month: 'Mar', Logistics: 12800, Banking: 10500, Shipping: 9400 },
    { month: 'Apr', Logistics: 10900, Banking: 9900, Shipping: 8900 },
    { month: 'May', Logistics: 13100, Banking: 11800, Shipping: 10500 },
    { month: 'Jun', Logistics: 13600, Banking: 12250, Shipping: 11440 },
  ];

  const COLORS = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];
  const activeData = sectorData[activeSector];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-indigo-100 to-cyan-200 bg-clip-text text-transparent">
          Financial Analytics Engine
        </h2>
        <p className="text-sm text-slate-400">Review profit & loss metrics, sector margin ratios, and operational expenditures</p>
      </div>

      {/* Sector selector tabs */}
      <div className="flex border-b border-slate-800 gap-2">
        <button
          onClick={() => setActiveSector('logistics')}
          className={`py-3 px-6 text-sm font-semibold border-b-2 transition-all ${
            activeSector === 'logistics'
              ? 'border-indigo-500 text-indigo-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Logistics Delivery Sector
        </button>
        <button
          onClick={() => setActiveSector('banking')}
          className={`py-3 px-6 text-sm font-semibold border-b-2 transition-all ${
            activeSector === 'banking'
              ? 'border-indigo-500 text-indigo-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Banking Secure Logistics
        </button>
        <button
          onClick={() => setActiveSector('shipping')}
          className={`py-3 px-6 text-sm font-semibold border-b-2 transition-all ${
            activeSector === 'shipping'
              ? 'border-indigo-500 text-indigo-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Shipping & Freight Sector
        </button>
      </div>

      {/* Active Sector P&L Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel rounded-xl p-5 border-l-4 border-l-indigo-500">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Gross Revenues</span>
          <span className="text-xl font-bold text-white block mt-1">₹{activeData.revenue.toLocaleString()}</span>
          <span className="text-xs text-emerald-400 flex items-center mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> +8.4% vs last period
          </span>
        </div>

        <div className="glass-panel rounded-xl p-5 border-l-4 border-l-cyan-500">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Operating Expenses</span>
          <span className="text-xl font-bold text-white block mt-1">₹{activeData.expenses.toLocaleString()}</span>
          <span className="text-xs text-rose-400 flex items-center mt-1">
            <ArrowDownRight className="w-3.5 h-3.5" /> +2.1% maintenance cost
          </span>
        </div>

        <div className="glass-panel rounded-xl p-5 border-l-4 border-l-emerald-500">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Net Sector Margin</span>
          <span className="text-xl font-bold text-emerald-400 block mt-1">{activeData.margin}%</span>
          <span className="text-xs text-emerald-400 flex items-center mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> Above SLA target (20%)
          </span>
        </div>

        <div className="glass-panel rounded-xl p-5 border-l-4 border-l-rose-500">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Estimated Leakage/Loss</span>
          <span className="text-xl font-bold text-rose-400 block mt-1">₹{activeData.loss.toLocaleString()}</span>
          <span className="text-xs text-slate-400 block mt-1">Transit delay penalties</span>
        </div>
      </div>

      {/* Itemized Grid & Pie Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Itemized manifest */}
        <div className="glass-panel rounded-2xl p-6">
          <h3 className="text-base font-bold text-white mb-4">{activeData.title}</h3>
          <div className="space-y-4">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase pb-2">
                  <th className="pb-2">Corporate Service Category</th>
                  <th className="pb-2">Sector Rev</th>
                  <th className="pb-2">Ops Cost</th>
                  <th className="pb-2 text-right">Margin (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {activeData.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/10">
                    <td className="py-3 font-semibold text-slate-200">{item.category}</td>
                    <td className="py-3 font-bold text-white">₹{item.revenue.toLocaleString()}</td>
                    <td className="py-3 text-slate-400">₹{item.cost.toLocaleString()}</td>
                    <td className="py-3 text-emerald-400 font-bold text-right">{item.margin}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Operating Expenditure Pie Chart */}
        <div className="glass-panel rounded-2xl p-6">
          <h3 className="text-base font-bold text-white mb-4">Operating Expenditure (OpEx) Allocation</h3>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={activeData.breakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="amount"
                  >
                    {activeData.breakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex-1 space-y-2.5 text-xs w-full">
              {activeData.breakdown.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center bg-slate-900/30 p-2 border border-slate-800/40 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                    <span className="font-semibold text-slate-300">{item.name}</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="font-bold text-white">₹{item.amount.toLocaleString()}</span>
                    <span className="text-slate-400 font-semibold w-8 text-right">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Comparative Sector Analysis and Profit Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 border-t border-slate-850 pt-6">
        {/* Rev vs Exp comparison */}
        <div className="glass-panel rounded-2xl p-6">
          <h3 className="text-base font-bold text-white mb-4">Revenues vs Expenditures (Comparison)</h3>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }} />
                <Legend />
                <Bar dataKey="Revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Expense" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Profit Trend lines */}
        <div className="glass-panel rounded-2xl p-6">
          <h3 className="text-base font-bold text-white mb-4">Historical Sector Net Profits</h3>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={profitTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }} />
                <Legend />
                <Line type="monotone" dataKey="Logistics" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="Banking" stroke="#06b6d4" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="Shipping" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
