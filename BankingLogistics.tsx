import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { Shield, ShieldAlert, ShieldCheck, DollarSign, Key, Truck, UserCheck, Clock, RefreshCw } from 'lucide-react';

interface Transaction {
  id: number;
  transactionId: string;
  branchDetails: string;
  cashAmount: number;
  routeDetails: string;
  securityStatus: string;
  riskLevel: string;
  vehicleNumber: string;
  securityGuards: string;
  lastUpdated: string;
}

export const BankingLogistics: React.FC = () => {
  const [txns, setTxns] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const currentUser = api.getCurrentUser();
  const canUpdate = currentUser?.role === 'SUPER_ADMIN' || currentUser?.role === 'OPERATIONS_MANAGER';

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const data = await api.getBanking();
      setTxns(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const handleStatusUpdate = async (id: number, status: string, riskLevel: string) => {
    try {
      await api.updateBankingStatus(id, status, riskLevel);
      loadTransactions();
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'SECURED':
        return (
          <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" /> Secured
          </span>
        );
      case 'EN_ROUTE':
        return (
          <span className="flex items-center gap-1.5 text-xs font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full uppercase tracking-wider animate-pulse">
            <Truck className="w-4 h-4 animate-bounce" /> En Route
          </span>
        );
      case 'COMPROMISED':
        return (
          <span className="flex items-center gap-1.5 text-xs font-bold text-rose-400 bg-rose-500/10 border border-rose-500/35 px-2.5 py-1 rounded-full uppercase tracking-wider animate-pulse">
            <ShieldAlert className="w-4 h-4" /> COMPROMISED
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400 bg-slate-500/10 border border-slate-500/20 px-2.5 py-1 rounded-full uppercase tracking-wider">
            <Clock className="w-4 h-4" /> Preparing
          </span>
        );
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'CRITICAL':
        return <span className="bg-rose-500/15 border border-rose-500/30 text-rose-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Critical</span>;
      case 'HIGH':
        return <span className="bg-amber-500/15 border border-amber-500/30 text-amber-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">High</span>;
      case 'MEDIUM':
        return <span className="bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Medium</span>;
      default:
        return <span className="bg-slate-500/15 border border-slate-800 text-slate-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Low</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-amber-100 to-indigo-200 bg-clip-text text-transparent">
            Secure Banking Logistics
          </h2>
          <p className="text-sm text-slate-400">Cash-in-Transit (CIT) vault movements, route alerts, and guard manifest controls</p>
        </div>
        <button 
          onClick={loadTransactions} 
          className="p-2.5 bg-slate-900/60 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all hover:bg-slate-900"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Overview stats for banking */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel rounded-xl p-5 border-l-4 border-l-amber-500 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold block">Total Cash Secured</span>
            <span className="text-2xl font-bold text-amber-400">
              ₹{txns.filter(t => t.securityStatus === 'SECURED').reduce((acc, curr) => acc + curr.cashAmount, 0).toLocaleString()}
            </span>
          </div>
          <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 border-l-4 border-l-cyan-500 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold block">Active Transit Cash</span>
            <span className="text-2xl font-bold text-cyan-400">
              ₹{txns.filter(t => t.securityStatus === 'EN_ROUTE').reduce((acc, curr) => acc + curr.cashAmount, 0).toLocaleString()}
            </span>
          </div>
          <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
            <Truck className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 border-l-4 border-l-rose-500 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold block">Compromised Vault Alerts</span>
            <span className="text-2xl font-bold text-rose-400">
              {txns.filter(t => t.securityStatus === 'COMPROMISED').length} Active Alerts
            </span>
          </div>
          <div className="p-3 bg-rose-500/10 rounded-xl text-rose-400">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Main Ledger */}
      <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="border-4 border-indigo-500/20 border-t-indigo-500 w-10 h-10 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/30 text-slate-400 font-semibold tracking-wider text-[11px] uppercase">
                  <th className="p-4">Transaction Code</th>
                  <th className="p-4">CIT Route Manifest</th>
                  <th className="p-4">Transit Value</th>
                  <th className="p-4">Logistics Vehicle</th>
                  <th className="p-4">Assigned Escort</th>
                  <th className="p-4">Risk Factor</th>
                  <th className="p-4">Status</th>
                  {canUpdate && <th className="p-4 text-center">Security Override</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {txns.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-900/10 transition-all">
                    <td className="p-4 font-bold text-amber-400 tracking-wide">{t.transactionId}</td>
                    <td className="p-4 font-semibold text-slate-200">{t.branchDetails}</td>
                    <td className="p-4 font-bold text-white">₹{t.cashAmount.toLocaleString()}</td>
                    <td className="p-4 text-slate-300 font-mono text-xs">{t.vehicleNumber}</td>
                    <td className="p-4 text-slate-300 font-medium">{t.securityGuards}</td>
                    <td className="p-4">{getRiskBadge(t.riskLevel)}</td>
                    <td className="p-4">{getStatusBadge(t.securityStatus)}</td>
                    {canUpdate && (
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          {t.securityStatus !== 'SECURED' && (
                            <button
                              onClick={() => handleStatusUpdate(t.id, 'SECURED', 'LOW')}
                              className="px-2.5 py-1.5 bg-emerald-600/20 border border-emerald-500/35 hover:bg-emerald-600 hover:text-white rounded-lg text-emerald-400 text-xs font-semibold transition-all"
                            >
                              Authorize Deposit
                            </button>
                          )}
                          {t.securityStatus === 'EN_ROUTE' && (
                            <button
                              onClick={() => handleStatusUpdate(t.id, 'COMPROMISED', 'CRITICAL')}
                              className="px-2.5 py-1.5 bg-rose-600/20 border border-rose-500/35 hover:bg-rose-600 hover:text-white rounded-lg text-rose-400 text-xs font-semibold transition-all"
                            >
                              Trigger Alert
                            </button>
                          )}
                          {t.securityStatus === 'COMPROMISED' && (
                            <button
                              onClick={() => handleStatusUpdate(t.id, 'EN_ROUTE', 'MEDIUM')}
                              className="px-2.5 py-1.5 bg-indigo-600/20 border border-indigo-500/35 hover:bg-indigo-600 hover:text-white rounded-lg text-indigo-400 text-xs font-semibold transition-all"
                            >
                              Reset Transit
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
