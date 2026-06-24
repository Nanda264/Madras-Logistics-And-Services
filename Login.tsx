import React, { useState } from 'react';
import { api } from '../api';
import { Shield, Key, User as UserIcon, Lock, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

interface LoginProps {
  onLoginSuccess: (user: any) => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api.login(username, password);
      onLoginSuccess(data);
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSelect = (role: string) => {
    setUsername(role);
    setPassword(`${role}123`);
    setError('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative p-4 bg-slate-950 overflow-hidden">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg glass-panel glass-card-glow rounded-2xl p-8 z-10"
      >
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="p-3 bg-indigo-600/20 border border-indigo-500/30 rounded-xl mb-3 shadow-lg shadow-indigo-500/10">
            <Compass className="w-10 h-10 text-cyan-400 animate-spin-slow" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-200 to-cyan-300 bg-clip-text text-transparent">
            MADRAS LOGISTICS
          </h1>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest mt-1">
            & Services Enterprise BI
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="bg-red-950/40 border border-red-500/30 text-red-200 text-sm p-3 rounded-lg text-center backdrop-blur-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Username</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                <UserIcon className="w-5 h-5" />
              </span>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full pl-10 pr-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                <Lock className="w-5 h-5" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-10 pr-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35 active:scale-[0.98] disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2 text-sm mt-2"
          >
            {loading ? (
              <span className="border-2 border-white/20 border-t-white w-5 h-5 rounded-full animate-spin" />
            ) : (
              <>
                <Key className="w-4 h-4" />
                Access Dashboard
              </>
            )}
          </button>
        </form>

        <div className="mt-8 border-t border-slate-800 pt-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4 justify-center">
            <Shield className="w-4 h-4 text-indigo-400" />
            Quick Role Demo Sign-In
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-medium">
            <button
              onClick={() => handleQuickSelect('admin')}
              className="py-2.5 px-3 bg-slate-900/40 border border-slate-800 hover:border-indigo-500/30 rounded-lg text-slate-300 hover:text-white transition-all text-left flex items-center justify-between"
            >
              <span>Super Admin</span>
              <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded border border-indigo-500/20 font-semibold uppercase">Admin</span>
            </button>
            <button
              onClick={() => handleQuickSelect('manager')}
              className="py-2.5 px-3 bg-slate-900/40 border border-slate-800 hover:border-indigo-500/30 rounded-lg text-slate-300 hover:text-white transition-all text-left flex items-center justify-between"
            >
              <span>Ops Manager</span>
              <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 rounded border border-cyan-500/20 font-semibold uppercase">Ops</span>
            </button>
            <button
              onClick={() => handleQuickSelect('finance')}
              className="py-2.5 px-3 bg-slate-900/40 border border-slate-800 hover:border-indigo-500/30 rounded-lg text-slate-300 hover:text-white transition-all text-left flex items-center justify-between"
            >
              <span>Finance Mgr</span>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20 font-semibold uppercase">Fin</span>
            </button>
            <button
              onClick={() => handleQuickSelect('executive')}
              className="py-2.5 px-3 bg-slate-900/40 border border-slate-800 hover:border-indigo-500/30 rounded-lg text-slate-300 hover:text-white transition-all text-left flex items-center justify-between"
            >
              <span>CS Executive</span>
              <span className="text-[10px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded border border-amber-500/20 font-semibold uppercase">Cust</span>
            </button>
          </div>
          <div className="mt-3 flex justify-center">
            <button
              onClick={() => handleQuickSelect('employee')}
              className="w-1/2 py-2 px-3 bg-slate-900/40 border border-slate-800 hover:border-indigo-500/30 rounded-lg text-slate-300 hover:text-white transition-all text-center flex items-center justify-center gap-2"
            >
              <span>Employee</span>
              <span className="text-[10px] bg-slate-500/15 text-slate-400 px-1.5 py-0.5 rounded border border-slate-500/20 font-semibold uppercase">Emp</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
