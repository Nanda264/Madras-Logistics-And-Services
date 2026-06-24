import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { Users, UserCheck, Star, Activity, Percent, Calendar, RefreshCw } from 'lucide-react';

interface Employee {
  id: number;
  employeeId: string;
  name: string;
  department: string;
  designation: string;
  status: string;
  attendanceRate: number;
  performanceScore: number;
  deliveryEfficiency: number;
}

export const EmployeeManagement: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  const currentUser = api.getCurrentUser();
  const canUpdate = currentUser?.role === 'SUPER_ADMIN' || currentUser?.role === 'OPERATIONS_MANAGER';

  const loadEmployees = async () => {
    setLoading(true);
    try {
      const data = await api.getEmployees();
      setEmployees(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleStatusChange = async (id: number, current: Employee, newStatus: string) => {
    try {
      await api.updateEmployee(id, {
        ...current,
        status: newStatus
      });
      loadEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  const avgPerformance = employees.reduce((acc, curr) => acc + curr.performanceScore, 0) / (employees.length || 1);
  const avgEfficiency = employees.reduce((acc, curr) => acc + curr.deliveryEfficiency, 0) / (employees.length || 1);
  const activeCount = employees.filter(e => e.status === 'ACTIVE').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-indigo-100 to-cyan-200 bg-clip-text text-transparent">
            Employee Directory &amp; Performance
          </h2>
          <p className="text-sm text-slate-400">Supervise roster attendance, delivery productivity scores, and assignment registries</p>
        </div>
        <button 
          onClick={loadEmployees} 
          className="p-2.5 bg-slate-900/60 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all hover:bg-slate-900"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Roster stats widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">Total Active Fleet Staff</span>
            <span className="text-xl font-bold text-white">{activeCount} / {employees.length} Active</span>
            <span className="text-[10px] text-emerald-400 block mt-0.5">94% average attendance rate</span>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
            <Star className="w-6 h-6 fill-cyan-400 text-cyan-400" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">Average Roster Score</span>
            <span className="text-xl font-bold text-white">{avgPerformance.toFixed(2)} / 5.0</span>
            <span className="text-[10px] text-emerald-400 block mt-0.5">Top benchmark targets met</span>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
            <Percent className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">Route Delivery Efficiency</span>
            <span className="text-xl font-bold text-white">{(avgEfficiency * 100).toFixed(1)}%</span>
            <span className="text-[10px] text-indigo-300 block mt-0.5">Calculated by SLA delivery margins</span>
          </div>
        </div>
      </div>

      {/* Main Roster List */}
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
                  <th className="p-4">Employee Code</th>
                  <th className="p-4">Full Name</th>
                  <th className="p-4">Corporate Sector</th>
                  <th className="p-4">Designation</th>
                  <th className="p-4 text-center">Attendance</th>
                  <th className="p-4 text-center">Performance Rating</th>
                  <th className="p-4 text-center">Transit Efficiency</th>
                  <th className="p-4">Status</th>
                  {canUpdate && <th className="p-4 text-center">Roster Controls</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {employees.map((e) => (
                  <tr key={e.id} className="hover:bg-slate-900/10 transition-all text-xs font-semibold">
                    <td className="p-4 font-bold text-indigo-400 tracking-wide">{e.employeeId}</td>
                    <td className="p-4 font-bold text-slate-200 text-sm">{e.name}</td>
                    <td className="p-4">
                      <span className="bg-slate-850 text-slate-400 border border-slate-800 px-2 py-0.5 rounded uppercase tracking-wider text-[9px]">
                        {e.department}
                      </span>
                    </td>
                    <td className="p-4 text-slate-300 font-medium">{e.designation}</td>
                    <td className="p-4 text-center text-slate-200">{(e.attendanceRate * 100).toFixed(0)}%</td>
                    <td className="p-4 text-center">
                      <span className="text-cyan-400 flex items-center justify-center gap-0.5 font-bold">
                        <Star className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400" /> {e.performanceScore}
                      </span>
                    </td>
                    <td className="p-4 text-center text-slate-200">{(e.deliveryEfficiency * 100).toFixed(0)}%</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-widest ${
                        e.status === 'ACTIVE'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {e.status}
                      </span>
                    </td>
                    {canUpdate && (
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          {e.status === 'ACTIVE' ? (
                            <button
                              onClick={() => handleStatusChange(e.id, e, 'ON_LEAVE')}
                              className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-white rounded-lg transition-all"
                            >
                              Grant Leave
                            </button>
                          ) : (
                            <button
                              onClick={() => handleStatusChange(e.id, e, 'ACTIVE')}
                              className="px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all shadow"
                            >
                              Recall Duty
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
