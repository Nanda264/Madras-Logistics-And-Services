import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { UserCheck, Star, ShieldAlert, Phone, Mail, FileText, PlusCircle, RefreshCw, MessageSquare } from 'lucide-react';

interface Customer {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  retentionRate: number;
  satisfactionRating: number;
  serviceHistory: string;
}

interface Interaction {
  id: number;
  customerName: string;
  type: string;
  details: string;
  timestamp: string;
  status: string;
}

export const CRM: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [type, setType] = useState('CALL');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState('RESOLVED');

  const loadCrmData = async () => {
    setLoading(true);
    try {
      const custData = await api.getCustomers();
      const intData = await api.getInteractions();
      setCustomers(custData);
      setInteractions(intData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCrmData();
  }, []);

  const handleLogInteraction = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createInteraction({
        customerName: selectedCustomer,
        type,
        details,
        status
      });
      setShowForm(false);
      setSelectedCustomer('');
      setDetails('');
      loadCrmData();
    } catch (err) {
      console.error(err);
    }
  };

  const avgRetention = customers.reduce((a, b) => a + b.retentionRate, 0) / (customers.length || 1);
  const avgSatisfaction = customers.reduce((a, b) => a + b.satisfactionRating, 0) / (customers.length || 1);
  const resolutionRate = interactions.filter(i => i.status === 'RESOLVED').length / (interactions.length || 1);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-indigo-100 to-cyan-200 bg-clip-text text-transparent">
            Customer Relationship Management
          </h2>
          <p className="text-sm text-slate-400">Track key corporate accounts, customer loyalty index, and logged communications</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={loadCrmData} 
            className="p-2.5 bg-slate-900/60 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all hover:bg-slate-900"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              if (customers.length > 0) setSelectedCustomer(customers[0].name);
              setShowForm(true);
            }}
            className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all shadow-lg flex items-center gap-2 text-sm"
          >
            <PlusCircle className="w-4 h-4" />
            Log Client Interaction
          </button>
        </div>
      </div>

      {/* CRM Dashboard widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">Account Retention Rate</span>
            <span className="text-xl font-bold text-white">{(avgRetention * 100).toFixed(1)}%</span>
            <span className="text-[10px] text-emerald-400 block mt-0.5">SLA loyalty benchmarks met</span>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
            <Star className="w-6 h-6 fill-cyan-400" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">Net Satisfaction Score</span>
            <span className="text-xl font-bold text-white">{avgSatisfaction.toFixed(2)} / 5.0</span>
            <span className="text-[10px] text-emerald-400 block mt-0.5">Corporate accounts survey feedback</span>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">Ticket Resolution Index</span>
            <span className="text-xl font-bold text-white">{(resolutionRate * 100).toFixed(1)}%</span>
            <span className="text-[10px] text-emerald-400 block mt-0.5">Support tickets resolved in Q2</span>
          </div>
        </div>
      </div>

      {/* Main split view: Customers List (Left) and Interactions Manifest (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Customer Manifest List */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-5 space-y-4">
          <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-indigo-400" />
            Key Accounts Manifest
          </h3>
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="border-4 border-indigo-500/20 border-t-indigo-500 w-8 h-8 rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-3">
              {customers.map((c) => (
                <div key={c.id} className="p-4 bg-slate-900/40 border border-slate-800/80 rounded-xl hover:border-slate-700/60 transition-all flex flex-col md:flex-row justify-between gap-4">
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-bold text-white">{c.name}</h4>
                    <p className="text-xs text-slate-400 font-semibold">{c.company}</p>
                    <div className="flex flex-wrap gap-4 text-xs pt-1">
                      <span className="text-slate-300 flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-indigo-400" /> {c.email}</span>
                      <span className="text-slate-300 flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-indigo-400" /> {c.phone}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 md:border-l md:border-slate-800 md:pl-6 text-xs shrink-0">
                    <div className="text-center">
                      <span className="text-slate-400 block">Retention</span>
                      <span className="font-bold text-white">{(c.retentionRate * 100).toFixed(0)}%</span>
                    </div>
                    <div className="text-center">
                      <span className="text-slate-400 block">Rating</span>
                      <span className="font-bold text-cyan-400 flex items-center gap-0.5 justify-center">
                        <Star className="w-3 h-3 fill-cyan-400 text-cyan-400" /> {c.satisfactionRating}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Interaction Tracker Log */}
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-cyan-400" />
            Communication Logs
          </h3>
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="border-4 border-indigo-500/20 border-t-indigo-500 w-8 h-8 rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              {interactions.map((int) => (
                <div key={int.id} className="p-3.5 bg-slate-900/60 border border-slate-800 rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white">{int.customerName}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${
                      int.status === 'RESOLVED' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}>
                      {int.status}
                    </span>
                  </div>
                  <p className="text-slate-300 font-medium leading-relaxed">{int.details}</p>
                  <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1 border-t border-slate-850">
                    <span className="bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded border border-indigo-500/20 font-bold uppercase tracking-wider">{int.type}</span>
                    <span>{new Date(int.timestamp).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Log Interaction Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg glass-panel glass-card-glow rounded-2xl p-6 relative">
            <h3 className="text-lg font-bold text-white mb-4">Log Account Communication</h3>
            <form onSubmit={handleLogInteraction} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Target Account</label>
                <select
                  value={selectedCustomer}
                  onChange={(e) => setSelectedCustomer(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-sm"
                >
                  {customers.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Interaction Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-sm"
                  >
                    <option value="CALL">PHONE CALL</option>
                    <option value="EMAIL">EMAIL MANIFEST</option>
                    <option value="SUPPORT">SUPPORT TICKET</option>
                    <option value="FEEDBACK">CLIENT FEEDBACK</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-sm"
                  >
                    <option value="RESOLVED">RESOLVED</option>
                    <option value="PENDING">PENDING</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Details &amp; Notes</label>
                <textarea
                  required
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                  placeholder="Record summary of call or support ticket details..."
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
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm shadow-md"
                >
                  Record Interaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
