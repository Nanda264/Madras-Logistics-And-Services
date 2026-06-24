import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { Search, Plus, Filter, Trash2, Edit2, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

interface Order {
  id: number;
  orderNumber: string;
  customerName: string;
  serviceType: string;
  origin: string;
  destination: string;
  status: string;
  assignedEmployeeName: string;
  revenue: number;
  cost: number;
  creationDate: string;
}

export const OrderManagement: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [serviceFilter, setServiceFilter] = useState('ALL');
  
  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  // Form states
  const [customerName, setCustomerName] = useState('');
  const [serviceType, setServiceType] = useState('PARCEL');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [assignedEmployeeName, setAssignedEmployeeName] = useState('');
  const [revenue, setRevenue] = useState(0);
  const [cost, setCost] = useState(0);
  const [status, setStatus] = useState('PENDING');

  const currentUser = api.getCurrentUser();
  const canModify = currentUser?.role === 'SUPER_ADMIN' || currentUser?.role === 'OPERATIONS_MANAGER';
  const canDelete = currentUser?.role === 'SUPER_ADMIN';

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await api.getOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createOrder({
        customerName,
        serviceType,
        origin,
        destination,
        assignedEmployeeName,
        revenue: Number(revenue),
        cost: Number(cost),
      });
      setShowAddModal(false);
      resetForm();
      loadOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (order: Order) => {
    setCurrentOrder(order);
    setCustomerName(order.customerName);
    setServiceType(order.serviceType);
    setOrigin(order.origin);
    setDestination(order.destination);
    setAssignedEmployeeName(order.assignedEmployeeName);
    setRevenue(order.revenue);
    setCost(order.cost);
    setStatus(order.status);
    setShowEditModal(true);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentOrder) return;
    try {
      await api.updateOrder(currentOrder.id, {
        customerName,
        serviceType,
        origin,
        destination,
        assignedEmployeeName,
        revenue: Number(revenue),
        cost: Number(cost),
        status,
      });
      setShowEditModal(false);
      resetForm();
      loadOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      await api.deleteOrder(id);
      loadOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setCustomerName('');
    setServiceType('PARCEL');
    setOrigin('');
    setDestination('');
    setAssignedEmployeeName('');
    setRevenue(0);
    setCost(0);
    setStatus('PENDING');
    setCurrentOrder(null);
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      order.customerName.toLowerCase().includes(search.toLowerCase()) ||
      order.origin.toLowerCase().includes(search.toLowerCase()) ||
      order.destination.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
    const matchesService = serviceFilter === 'ALL' || order.serviceType === serviceFilter;

    return matchesSearch && matchesStatus && matchesService;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DELIVERED': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'IN_TRANSIT': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      case 'PROCESSING': return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
      case 'PENDING': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'CANCELLED': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-indigo-100 to-cyan-200 bg-clip-text text-transparent">
            Order Management
          </h2>
          <p className="text-sm text-slate-400">View and manage dispatch routes and corporate manifests</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={loadOrders} 
            className="p-2.5 bg-slate-900/60 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all hover:bg-slate-900"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          {canModify && (
            <button
              onClick={() => { resetForm(); setShowAddModal(true); }}
              className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              Create Manifest
            </button>
          )}
        </div>
      </div>

      {/* Search & Filters */}
      <div className="glass-panel rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative w-full md:flex-1">
          <Search className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 w-5 h-5 pointer-events-none self-center" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Order ID, Client, Route..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900/40 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
          />
        </div>
        
        <div className="flex flex-wrap w-full md:w-auto items-center gap-3">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase tracking-wider">
            <Filter className="w-4 h-4 text-indigo-400" />
            Filters
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl text-slate-300 py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 text-xs font-medium"
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="PROCESSING">Processing</option>
            <option value="IN_TRANSIT">In Transit</option>
            <option value="DELIVERED">Delivered</option>
            <option value="CANCELLED">Cancelled</option>
          </select>

          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl text-slate-300 py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 text-xs font-medium"
          >
            <option value="ALL">All Services</option>
            <option value="PARCEL">Parcel Delivery</option>
            <option value="FREIGHT">Freight Management</option>
            <option value="LAST_MILE">Last-Mile Delivery</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="glass-panel rounded-2xl overflow-hidden relative border border-white/5">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="border-4 border-indigo-500/20 border-t-indigo-500 w-10 h-10 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/30 text-slate-400 font-semibold tracking-wider text-[11px] uppercase">
                  <th className="p-4">Order Code</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Service</th>
                  <th className="p-4">Route (Origin → Destination)</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Assigned Personnel</th>
                  <th className="p-4">Value</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-slate-500 font-medium">
                      No active manifests matching current criteria
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-900/20 transition-all">
                      <td className="p-4 font-bold text-white tracking-wide">{order.orderNumber}</td>
                      <td className="p-4 font-semibold text-slate-200">{order.customerName}</td>
                      <td className="p-4">
                        <span className="text-[10px] bg-slate-850 border border-slate-800 text-slate-300 font-semibold tracking-widest uppercase px-2 py-0.5 rounded-full">
                          {order.serviceType}
                        </span>
                      </td>
                      <td className="p-4 text-slate-300 font-medium">
                        {order.origin} <span className="text-indigo-400 font-bold mx-1">→</span> {order.destination}
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4 text-slate-300 font-medium">{order.assignedEmployeeName || 'Unassigned'}</td>
                      <td className="p-4 font-bold text-emerald-400">₹{order.revenue.toLocaleString()}</td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          {canModify ? (
                            <button
                              onClick={() => handleEdit(order)}
                              className="p-1.5 bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white rounded-lg hover:border-indigo-500/40 transition-all"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                          ) : (
                            <span className="text-slate-600 text-xs">Read-Only</span>
                          )}
                          {canDelete && (
                            <button
                              onClick={() => handleDelete(order.id)}
                              className="p-1.5 bg-slate-900/60 border border-slate-800 text-rose-500 hover:bg-rose-500/10 rounded-lg hover:border-rose-500/40 transition-all"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create Order Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg glass-panel glass-card-glow rounded-2xl p-6 relative">
            <h3 className="text-lg font-bold text-white mb-4">Create Shipping Manifest</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Customer Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                  placeholder="e.g. Apollo Purchase"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Service Type</label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-sm"
                  >
                    <option value="PARCEL">PARCEL</option>
                    <option value="FREIGHT">FREIGHT</option>
                    <option value="LAST_MILE">LAST_MILE</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Assigned Driver</label>
                  <input
                    type="text"
                    value={assignedEmployeeName}
                    onChange={(e) => setAssignedEmployeeName(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                    placeholder="e.g. Mani Maran"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Origin Node</label>
                  <input
                    type="text"
                    required
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                    placeholder="Chennai Hub"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Destination Node</label>
                  <input
                    type="text"
                    required
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                    placeholder="Bengaluru Hub"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Revenue (₹)</label>
                  <input
                    type="number"
                    required
                    value={revenue}
                    onChange={(e) => setRevenue(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Est. Cost (₹)</label>
                  <input
                    type="number"
                    required
                    value={cost}
                    onChange={(e) => setCost(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-850 rounded-xl text-slate-400 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm shadow-md"
                >
                  Save Manifest
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Order Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg glass-panel glass-card-glow rounded-2xl p-6 relative">
            <h3 className="text-lg font-bold text-white mb-4">Edit Manifest {currentOrder?.orderNumber}</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Customer Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Service Type</label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-sm"
                  >
                    <option value="PARCEL">PARCEL</option>
                    <option value="FREIGHT">FREIGHT</option>
                    <option value="LAST_MILE">LAST_MILE</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Manifest Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-sm"
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="PROCESSING">PROCESSING</option>
                    <option value="IN_TRANSIT">IN_TRANSIT</option>
                    <option value="DELIVERED">DELIVERED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Origin Node</label>
                  <input
                    type="text"
                    required
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Destination Node</label>
                  <input
                    type="text"
                    required
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Revenue (₹)</label>
                  <input
                    type="number"
                    required
                    value={revenue}
                    onChange={(e) => setRevenue(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Est. Cost (₹)</label>
                  <input
                    type="number"
                    required
                    value={cost}
                    onChange={(e) => setCost(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Assigned Driver</label>
                <input
                  type="text"
                  value={assignedEmployeeName}
                  onChange={(e) => setAssignedEmployeeName(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-850 rounded-xl text-slate-400 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm shadow-md"
                >
                  Update Manifest
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
