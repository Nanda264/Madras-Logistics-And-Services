import axios from 'axios';

const API_BASE = window.location.port === '5173' ? 'http://localhost:8080/api' : '/api';

// Create Axios Instance
const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT Token to requests
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// ==================== SEEDED DUMMY DATA FOR FALLBACK STATE ====================
let localOrders = [
  { id: 1, orderNumber: "ML-1001", customerName: "Tata Motors Logistics", serviceType: "FREIGHT", origin: "Chennai Port", destination: "Pune Industrial Area", status: "DELIVERED", assignedEmployeeName: "Karthik Raja", revenue: 12500.0, cost: 8500.0, creationDate: new Date(Date.now() - 10 * 86400000).toISOString() },
  { id: 2, orderNumber: "ML-1002", customerName: "Infosys Facilities", serviceType: "PARCEL", origin: "Bengaluru Tech Park", destination: "Chennai OMR Office", status: "DELIVERED", assignedEmployeeName: "Subramanian P", revenue: 1200.0, cost: 450.0, creationDate: new Date(Date.now() - 8 * 86400000).toISOString() },
  { id: 3, orderNumber: "ML-1003", customerName: "MRF Corporate Supply", serviceType: "FREIGHT", origin: "Chennai Factory", destination: "Hyderabad Hub", status: "IN_TRANSIT", assignedEmployeeName: "Ganesh Kumar", revenue: 9500.0, cost: 6800.0, creationDate: new Date(Date.now() - 2 * 86400000).toISOString() },
  { id: 4, orderNumber: "ML-1004", customerName: "Apollo Purchase", serviceType: "LAST_MILE", origin: "Chennai Warehouse", destination: "Apollo Greams Road", status: "DELIVERED", assignedEmployeeName: "Mani Maran", revenue: 800.0, cost: 300.0, creationDate: new Date(Date.now() - 1 * 86400000).toISOString() },
  { id: 5, orderNumber: "ML-1005", customerName: "Reliance Ops", serviceType: "FREIGHT", origin: "Tuticorin Port", destination: "Bengaluru Distribution Center", status: "IN_TRANSIT", assignedEmployeeName: "Arun Prasath", revenue: 15400.0, cost: 11000.0, creationDate: new Date(Date.now() - 3 * 86400000).toISOString() },
  { id: 6, orderNumber: "ML-1006", customerName: "Wipro Consumer", serviceType: "PARCEL", origin: "Coimbatore Hub", destination: "Kochi Terminal", status: "PROCESSING", assignedEmployeeName: "Vijay Kumar", revenue: 3400.0, cost: 2100.0, creationDate: new Date(Date.now() - 1 * 86400000).toISOString() },
  { id: 7, orderNumber: "ML-1007", customerName: "Saint-Gobain", serviceType: "FREIGHT", origin: "Sriperumbudur Factory", destination: "Mumbai Warehouse", status: "PENDING", assignedEmployeeName: "Senthil Nathan", revenue: 18200.0, cost: 13400.0, creationDate: new Date().toISOString() },
  { id: 8, orderNumber: "ML-1008", customerName: "TVS Motors", serviceType: "FREIGHT", origin: "Hosur Plant", destination: "Chennai Port", status: "DELIVERED", assignedEmployeeName: "Subramanian P", revenue: 8900.0, cost: 6000.0, creationDate: new Date(Date.now() - 12 * 86400000).toISOString() },
  { id: 9, orderNumber: "ML-1009", customerName: "Samsung Electronics", serviceType: "LAST_MILE", origin: "Sriperumbudur Hub", destination: "Chennai Retail Park", status: "CANCELLED", assignedEmployeeName: "Karthik Raja", revenue: 2300.0, cost: 500.0, creationDate: new Date(Date.now() - 5 * 86400000).toISOString() },
  { id: 10, orderNumber: "ML-1010", customerName: "ITC Ltd", serviceType: "PARCEL", origin: "Chennai Warehouse", destination: "Coimbatore Office", status: "DELIVERED", assignedEmployeeName: "Mani Maran", revenue: 1500.0, cost: 800.0, creationDate: new Date(Date.now() - 4 * 86400000).toISOString() }
];

let localShipments = [
  { id: 1, shipmentId: "SH-1001", orderNumber: "ML-1001", route: "Chennai -> Bengaluru -> Pune", currentLocation: "Pune", latitude: 18.5204, longitude: 73.8567, eta: "0 Hours (Delivered)", deliveryStatus: "DELIVERED", delayRisk: "LOW" },
  { id: 2, shipmentId: "SH-1002", orderNumber: "ML-1002", route: "Bengaluru -> Chennai", currentLocation: "Chennai", latitude: 13.0827, longitude: 80.2707, eta: "0 Hours (Delivered)", deliveryStatus: "DELIVERED", delayRisk: "LOW" },
  { id: 3, shipmentId: "SH-1003", orderNumber: "ML-1003", route: "Chennai -> Nellore -> Hyderabad", currentLocation: "Nellore Bypass", latitude: 14.4426, longitude: 79.9865, eta: "4 Hours", deliveryStatus: "IN_TRANSIT", delayRisk: "MEDIUM" },
  { id: 4, shipmentId: "SH-1004", orderNumber: "ML-1004", route: "Chennai Warehouse -> Greams Road", currentLocation: "Greams Road", latitude: 13.0601, longitude: 80.2520, eta: "0 Hours (Delivered)", deliveryStatus: "DELIVERED", delayRisk: "LOW" },
  { id: 5, shipmentId: "SH-1005", orderNumber: "ML-1005", route: "Tuticorin -> Madurai -> Salem -> Bengaluru", currentLocation: "Salem Highway", latitude: 11.6643, longitude: 78.1460, eta: "8 Hours", deliveryStatus: "IN_TRANSIT", delayRisk: "HIGH" },
  { id: 6, shipmentId: "SH-1006", orderNumber: "ML-1006", route: "Coimbatore -> Palakkad -> Kochi", currentLocation: "Coimbatore Hub", latitude: 11.0168, longitude: 76.9558, eta: "12 Hours", deliveryStatus: "PROCESSING", delayRisk: "LOW" }
];

let localBanking = [
  { id: 1, transactionId: "TXN-7001", branchDetails: "SBI Main Branch Chennai -> RBI Chennai Office", cashAmount: 1200000.0, routeDetails: "Anna Salai Route", securityStatus: "SECURED", riskLevel: "LOW", vehicleNumber: "TN-01-AX-4001", securityGuards: "Inspector Rajesh, Guard Vinod", lastUpdated: new Date().toISOString() },
  { id: 2, transactionId: "TXN-7002", branchDetails: "ICICI T-Nagar Branch -> SBI Nungambakkam", cashAmount: 450000.0, routeDetails: "G.N. Chetty Road Bypass", securityStatus: "EN_ROUTE", riskLevel: "MEDIUM", vehicleNumber: "TN-02-BY-8004", securityGuards: "Inspector Kumar, Guard Selvan", lastUpdated: new Date().toISOString() },
  { id: 3, transactionId: "TXN-7003", branchDetails: "HDFC Mount Road -> RBI Chennai Office", cashAmount: 2800000.0, routeDetails: "Mount Road VIP Route", securityStatus: "EN_ROUTE", riskLevel: "HIGH", vehicleNumber: "TN-01-CZ-3200", securityGuards: "Inspector Sekar, Guards Babu & Das", lastUpdated: new Date().toISOString() },
  { id: 4, transactionId: "TXN-7004", branchDetails: "Axis Bank Adyar -> SBI Guindy", cashAmount: 750000.0, routeDetails: "Rajiv Gandhi Salai Route", securityStatus: "SECURED", riskLevel: "LOW", vehicleNumber: "TN-09-DE-5011", securityGuards: "Inspector Siva, Guard Ramu", lastUpdated: new Date().toISOString() },
  { id: 5, transactionId: "TXN-7005", branchDetails: "Indian Bank Mylapore -> Reserve Vault", cashAmount: 3500000.0, routeDetails: "Beach Road Route", securityStatus: "COMPROMISED", riskLevel: "CRITICAL", vehicleNumber: "TN-07-EF-1100", securityGuards: "Inspector Mani, Guards Vel & Vasu", lastUpdated: new Date().toISOString() }
];

let localCustomers = [
  { id: 1, name: "Tata Motors Logistics", company: "Tata Motors Group", email: "logistics.tata@tatamotors.com", phone: "+91-22-66658282", retentionRate: 0.96, satisfactionRating: 4.8, serviceHistory: "Freight delivery, heavy transportation services" },
  { id: 2, name: "Infosys Facilities", company: "Infosys Technologies", email: "facilities@infosys.com", phone: "+91-80-28520261", retentionRate: 0.94, satisfactionRating: 4.5, serviceHistory: "OMR Office parcels, corporate dispatch services" },
  { id: 3, name: "Apollo Purchase", company: "Apollo Hospitals Enterprise", email: "purchase@apollohospitals.com", phone: "+91-44-28290200", retentionRate: 0.98, satisfactionRating: 4.9, serviceHistory: "Medical equipment logistics, last-mile express deliveries" },
  { id: 4, name: "MRF Corporate Supply", company: "MRF Tyres Limited", email: "supply.chain@mrf.co.in", phone: "+91-44-28292777", retentionRate: 0.91, satisfactionRating: 4.2, serviceHistory: "Tyre distribution, bulk cargo logistics" },
  { id: 5, name: "Reliance Ops", company: "Reliance Retail Ltd", email: "ops@reliance.com", phone: "+91-22-35555000", retentionRate: 0.95, satisfactionRating: 4.6, serviceHistory: "Retail inventory distribution, south India trade hub shipping" }
];

let localInteractions = [
  { id: 1, customerName: "Tata Motors Logistics", type: "CALL", details: "Inquired about freight delay near Pune due to toll plaza congestion.", timestamp: new Date(Date.now() - 4 * 3600000).toISOString(), status: "RESOLVED" },
  { id: 2, customerName: "Infosys Facilities", type: "EMAIL", details: "Requesting monthly shipping summary for billing audits.", timestamp: new Date(Date.now() - 24 * 3600000).toISOString(), status: "PENDING" },
  { id: 3, customerName: "Apollo Purchase", type: "SUPPORT", details: "Critical priority: Medical supply shipment dispatch verification.", timestamp: new Date(Date.now() - 3600000).toISOString(), status: "IN_PROGRESS" },
  { id: 4, customerName: "MRF Corporate Supply", type: "FEEDBACK", details: "Customer highly satisfied with safety precautions for bulky freight cargo.", timestamp: new Date(Date.now() - 72 * 3600000).toISOString(), status: "RESOLVED" },
  { id: 5, customerName: "Reliance Ops", type: "CALL", details: "Updated transport schedule coordinates for Tuticorin shipment.", timestamp: new Date(Date.now() - 6 * 3600000).toISOString(), status: "RESOLVED" }
];

let localEmployees = [
  { id: 1, employeeId: "EMP-2001", name: "Karthik Raja", department: "LOGISTICS", designation: "Senior Driver", status: "ACTIVE", attendanceRate: 0.98, performanceScore: 4.8, deliveryEfficiency: 0.97 },
  { id: 2, employeeId: "EMP-2002", name: "Subramanian P", department: "LOGISTICS", designation: "Fleet Operations Driver", status: "ACTIVE", attendanceRate: 0.96, performanceScore: 4.6, deliveryEfficiency: 0.94 },
  { id: 3, employeeId: "EMP-2003", name: "Ganesh Kumar", department: "LOGISTICS", designation: "Heavy Freight Operator", status: "ACTIVE", attendanceRate: 0.95, performanceScore: 4.7, deliveryEfficiency: 0.95 },
  { id: 4, employeeId: "EMP-2004", name: "Mani Maran", department: "LOGISTICS", designation: "Last-Mile Delivery Executive", status: "ACTIVE", attendanceRate: 0.99, performanceScore: 4.9, deliveryEfficiency: 0.98 },
  { id: 5, employeeId: "EMP-2005", name: "Arun Prasath", department: "LOGISTICS", designation: "Interstate Fleet Driver", status: "ACTIVE", attendanceRate: 0.92, performanceScore: 4.3, deliveryEfficiency: 0.89 },
  { id: 6, employeeId: "EMP-2006", name: "Vijay Kumar", department: "LOGISTICS", designation: "Delivery Partner", status: "ACTIVE", attendanceRate: 0.94, performanceScore: 4.4, deliveryEfficiency: 0.91 },
  { id: 7, employeeId: "EMP-3001", name: "Rajesh Khanna", department: "BANKING", designation: "Secure Transit Officer", status: "ACTIVE", attendanceRate: 0.99, performanceScore: 4.9, deliveryEfficiency: 0.99 },
  { id: 8, employeeId: "EMP-3002", name: "Sekar Pandian", department: "BANKING", designation: "Armed Transit Guard", status: "ACTIVE", attendanceRate: 0.97, performanceScore: 4.7, deliveryEfficiency: 0.96 },
  { id: 9, employeeId: "EMP-4001", name: "Senthil Nathan", department: "ADMIN", designation: "Operations Coordinator", status: "ACTIVE", attendanceRate: 0.98, performanceScore: 4.8, deliveryEfficiency: 0.97 },
  { id: 10, employeeId: "EMP-4002", name: "Meena Kumari", department: "ADMIN", designation: "Customer Relationship Specialist", status: "ACTIVE", attendanceRate: 0.99, performanceScore: 4.9, deliveryEfficiency: 0.98 }
];

let localRisks = [
  { id: 1, title: "Suez Canal Port Congestion", riskLevel: "CRITICAL", affectedRegions: "Middle East, Europe-Asia Trade", expectedDelays: "5-7 Days", recommendedActions: "Re-route freight around Cape of Good Hope or buffer inventory levels.", impactPercentage: 82.0 },
  { id: 2, title: "South India Monsoon Disruptions", riskLevel: "HIGH", affectedRegions: "Chennai, Madurai, Tuticorin Routes", expectedDelays: "1-2 Days", recommendedActions: "Initiate bypass routes via interior highways; secure moisture-proof cargo wrapping.", impactPercentage: 65.0 },
  { id: 3, title: "Fuel Price Escalation (Crude Volatility)", riskLevel: "MEDIUM", affectedRegions: "Global Operations, All Fleets", expectedDelays: "N/A (Cost Impact)", recommendedActions: "Adjust fuel surcharge indexing; optimize dispatch routes to reduce empty mileage.", impactPercentage: 45.0 },
  { id: 4, title: "Ennore Port Labor Strike", riskLevel: "HIGH", affectedRegions: "Ennore Port & North Chennai Corridor", expectedDelays: "2-3 Days", recommendedActions: "Divert incoming containers to Kattupalli or Chennai Port; schedule road transfers.", impactPercentage: 70.0 },
  { id: 5, title: "Geopolitical Strain in Red Sea Corridor", riskLevel: "CRITICAL", affectedRegions: "International Shipping Lanes", expectedDelays: "7-10 Days", recommendedActions: "Coordinate with marine insurers; prioritize shipping contracts utilizing air/rail alternatives.", impactPercentage: 88.0 }
];

// ==================== END SEEDED DUMMY DATA ====================

// API Functions
export const api = {
  // Authentication
  login: async (username: string, password: string) => {
    try {
      const res = await client.post('/auth/signin', { username, password });
      localStorage.setItem('token', res.data.accessToken);
      localStorage.setItem('user', JSON.stringify(res.data));
      return res.data;
    } catch (err) {
      console.warn('Backend connection failed, performing local auth fallback...');
      // Simple fallback auth
      const roles: Record<string, string> = {
        admin: 'SUPER_ADMIN',
        manager: 'OPERATIONS_MANAGER',
        finance: 'FINANCE_MANAGER',
        executive: 'CUSTOMER_SERVICE',
        employee: 'EMPLOYEE'
      };

      if (roles[username] && password === `${username}123`) {
        const dummyUser = {
          accessToken: 'mock-jwt-token-123456',
          id: 1,
          username,
          email: `${username}@madraslogistics.com`,
          role: roles[username]
        };
        localStorage.setItem('token', dummyUser.accessToken);
        localStorage.setItem('user', JSON.stringify(dummyUser));
        return dummyUser;
      }
      throw new Error('Invalid username or password');
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Dashboard Statistics
  getStats: async () => {
    try {
      const res = await client.get('/dashboard/stats');
      return res.data;
    } catch (err) {
      console.warn('Using local stats fallback...');
      const totalOrders = localOrders.length;
      const activeShipments = localShipments.filter(s => s.deliveryStatus === 'IN_TRANSIT').length;
      const deliveredOrders = localOrders.filter(o => o.status === 'DELIVERED').length;
      const pendingDeliveries = localOrders.filter(o => o.status === 'PENDING' || o.status === 'PROCESSING').length;
      const totalCashDelivered = localBanking.filter(b => b.securityStatus === 'SECURED').reduce((acc, curr) => acc + curr.cashAmount, 0);
      const activeCashRoutes = localBanking.filter(b => b.securityStatus === 'EN_ROUTE').length;
      const revenue = localOrders.reduce((acc, curr) => acc + curr.revenue, 0);
      const cost = localOrders.reduce((acc, curr) => acc + curr.cost, 0);
      const profit = revenue - cost;
      const loss = localOrders.filter(o => o.status === 'CANCELLED').reduce((acc, curr) => acc + curr.cost, 0);
      const satisfaction = localCustomers.reduce((acc, curr) => acc + curr.satisfactionRating, 0) / localCustomers.length;

      return {
        totalOrders,
        activeShipments,
        deliveredOrders,
        pendingDeliveries,
        totalCashDelivered,
        activeCashRoutes,
        revenue,
        profit,
        loss,
        satisfaction
      };
    }
  },

  getRevenueTrend: async () => {
    try {
      const res = await client.get('/dashboard/charts/revenue-trend');
      return res.data;
    } catch (err) {
      return [
        { month: 'Jan', revenue: 62000, expense: 45000, profit: 17000 },
        { month: 'Feb', revenue: 71000, expense: 52000, profit: 19000 },
        { month: 'Mar', revenue: 83000, expense: 58000, profit: 25000 },
        { month: 'Apr', revenue: 79000, expense: 56000, profit: 23000 },
        { month: 'May', revenue: 95000, expense: 68000, profit: 27000 },
        { month: 'Jun', revenue: 105600, expense: 74000, profit: 31600 }
      ];
    }
  },

  getSectorPerformance: async () => {
    try {
      const res = await client.get('/dashboard/charts/sector-performance');
      return res.data;
    } catch (err) {
      return [
        { sector: 'Logistics Delivery', revenue: 48000, margin: 28, shipments: 320 },
        { sector: 'Banking Logistics', revenue: 35000, margin: 35, shipments: 84 },
        { sector: 'Shipping Logistics', revenue: 52000, margin: 22, shipments: 185 }
      ];
    }
  },

  getAiForecast: async () => {
    try {
      const res = await client.get('/dashboard/ai-forecast');
      return res.data;
    } catch (err) {
      return [
        { period: 'Jan', volume: 240, revenue: 62.0, isForecast: false },
        { period: 'Feb', volume: 260, revenue: 71.0, isForecast: false },
        { period: 'Mar', volume: 310, revenue: 83.0, isForecast: false },
        { period: 'Apr', volume: 290, revenue: 79.0, isForecast: false },
        { period: 'May', volume: 350, revenue: 95.0, isForecast: false },
        { period: 'Jun', volume: 390, revenue: 105.6, isForecast: false },
        { period: 'Jul (FC)', volume: 425, revenue: 114.5, isForecast: true },
        { period: 'Aug (FC)', volume: 450, revenue: 122.0, isForecast: true },
        { period: 'Sep (FC)', volume: 485, revenue: 131.2, isForecast: true }
      ];
    }
  },

  // Orders
  getOrders: async () => {
    try {
      const res = await client.get('/orders');
      return res.data;
    } catch (err) {
      return localOrders;
    }
  },

  createOrder: async (order: any) => {
    try {
      const res = await client.post('/orders', order);
      return res.data;
    } catch (err) {
      const newOrder = {
        id: localOrders.length + 1,
        orderNumber: `ML-${1000 + localOrders.length + 1}`,
        status: 'PENDING',
        creationDate: new Date().toISOString(),
        ...order
      };
      localOrders.unshift(newOrder);
      // Create mock shipment automatically
      const newShipment = {
        id: localShipments.length + 1,
        shipmentId: `SH-${1000 + localShipments.length + 1}`,
        orderNumber: newOrder.orderNumber,
        route: `${newOrder.origin} -> ${newOrder.destination}`,
        currentLocation: newOrder.origin,
        latitude: 13.0827 + (Math.random() - 0.5) * 5,
        longitude: 80.2707 + (Math.random() - 0.5) * 5,
        eta: "24 Hours",
        deliveryStatus: "PROCESSING",
        delayRisk: "LOW"
      };
      localShipments.unshift(newShipment);
      return newOrder;
    }
  },

  updateOrder: async (id: number, order: any) => {
    try {
      const res = await client.put(`/orders/${id}`, order);
      return res.data;
    } catch (err) {
      localOrders = localOrders.map(o => o.id === id ? { ...o, ...order } : o);
      return order;
    }
  },

  deleteOrder: async (id: number) => {
    try {
      await client.delete(`/orders/${id}`);
    } catch (err) {
      localOrders = localOrders.filter(o => o.id !== id);
    }
  },

  // Shipments
  getShipments: async () => {
    try {
      const res = await client.get('/shipments');
      return res.data;
    } catch (err) {
      return localShipments;
    }
  },

  updateShipment: async (id: number, shipment: any) => {
    try {
      const res = await client.put(`/shipments/${id}`, shipment);
      return res.data;
    } catch (err) {
      localShipments = localShipments.map(s => s.id === id ? { ...s, ...shipment } : s);
      return shipment;
    }
  },

  // Banking
  getBanking: async () => {
    try {
      const res = await client.get('/banking');
      return res.data;
    } catch (err) {
      return localBanking;
    }
  },

  updateBankingStatus: async (id: number, status: string, riskLevel: string) => {
    try {
      const res = await client.put(`/banking/${id}/status?status=${status}&riskLevel=${riskLevel}`);
      return res.data;
    } catch (err) {
      localBanking = localBanking.map(b => b.id === id ? { ...b, securityStatus: status, riskLevel, lastUpdated: new Date().toISOString() } : b);
      return localBanking.find(b => b.id === id);
    }
  },

  // CRM
  getCustomers: async () => {
    try {
      const res = await client.get('/crm/customers');
      return res.data;
    } catch (err) {
      return localCustomers;
    }
  },

  getInteractions: async () => {
    try {
      const res = await client.get('/crm/interactions');
      return res.data;
    } catch (err) {
      return localInteractions;
    }
  },

  createInteraction: async (interaction: any) => {
    try {
      const res = await client.post('/crm/interactions', interaction);
      return res.data;
    } catch (err) {
      const newInt = {
        id: localInteractions.length + 1,
        timestamp: new Date().toISOString(),
        status: 'PENDING',
        ...interaction
      };
      localInteractions.unshift(newInt);
      return newInt;
    }
  },

  // Employees
  getEmployees: async () => {
    try {
      const res = await client.get('/employees');
      return res.data;
    } catch (err) {
      return localEmployees;
    }
  },

  updateEmployee: async (id: number, employee: any) => {
    try {
      const res = await client.put(`/employees/${id}`, employee);
      return res.data;
    } catch (err) {
      localEmployees = localEmployees.map(e => e.id === id ? { ...e, ...employee } : e);
      return employee;
    }
  },

  // Risks
  getRisks: async () => {
    try {
      const res = await client.get('/risks');
      return res.data;
    } catch (err) {
      return localRisks;
    }
  },

  createRisk: async (risk: any) => {
    try {
      const res = await client.post('/risks', risk);
      return res.data;
    } catch (err) {
      const newRisk = {
        id: localRisks.length + 1,
        ...risk
      };
      localRisks.push(newRisk);
      return newRisk;
    }
  },

  deleteRisk: async (id: number) => {
    try {
      await client.delete(`/risks/${id}`);
    } catch (err) {
      localRisks = localRisks.filter(r => r.id !== id);
    }
  },

  // AI Assistant Chat
  askAi: async (message: string) => {
    try {
      const res = await client.post('/dashboard/ai-chat', { message });
      return res.data.reply;
    } catch (err) {
      // Client-side rule parser fallback
      const input = message.toLowerCase().trim();
      if (input.includes('revenue') || input.includes('profit') || input.includes('loss') || input.includes('finance')) {
        const rev = localOrders.reduce((acc, curr) => acc + curr.revenue, 0);
        const cost = localOrders.reduce((acc, curr) => acc + curr.cost, 0);
        const prof = rev - cost;
        return `[AI Local Engine] Financial overview: Total logged logistics revenue is **₹${rev.toLocaleString()}**, expenses are **₹${cost.toLocaleString()}**, yielding an active profit of **₹${prof.toLocaleString()}**.`;
      }
      if (input.includes('order') || input.includes('delivery')) {
        const total = localOrders.length;
        const delivered = localOrders.filter(o => o.status === 'DELIVERED').length;
        const transit = localOrders.filter(o => o.status === 'IN_TRANSIT').length;
        return `[AI Local Engine] Shipment Logs: We have **${total} total orders** on ledger. **${delivered}** delivered and **${transit}** in transit.`;
      }
      if (input.includes('cash') || input.includes('banking') || input.includes('security')) {
        const securedCash = localBanking.filter(b => b.securityStatus === 'SECURED').reduce((a, b) => a + b.cashAmount, 0);
        const active = localBanking.filter(b => b.securityStatus === 'EN_ROUTE').length;
        return `[AI Local Engine] Banking Operations: Securely deposited **₹${securedCash.toLocaleString()}** to bank vaults. Currently supervising **${active} active transit routes** with high-alert surveillance.`;
      }
      if (input.includes('employee') || input.includes('driver') || input.includes('performance')) {
        const bestEmp = localEmployees.reduce((prev, current) => (prev.performanceScore > current.performanceScore) ? prev : current);
        return `[AI Local Engine] Staff Directory: A total of **${localEmployees.length} personnel** are tracked. Top-performing member is **${bestEmp.name}** with a rating of **${bestEmp.performanceScore}/5.0** and ${Math.round(bestEmp.deliveryEfficiency * 100)}% route efficiency.`;
      }
      if (input.includes('risk') || input.includes('crisis') || input.includes('delay')) {
        const critical = localRisks.filter(r => r.riskLevel === 'CRITICAL').length;
        return `[AI Local Engine] Risk Intelligence: Found **${critical} Critical Level disruptions** affecting routes. Main disruptor is Suez Canal Congestion (5-7 days delay forecast) and South India Monsoon Warnings.`;
      }
      if (input.includes('philosophy') || input.includes('tamil') || input.includes('brand')) {
        return `Brand philosophy of Madras Logistics & Services:
        
- **GOD (இறைநம்பிக்கை)**: "Faith, Integrity and Responsibility" / "இறைநம்பிக்கை, நேர்மை மற்றும் பொறுப்புணர்வு"
- **VICTORY (வெற்றி)**: "Success through Dedication and Excellence" / "அர்ப்பணிப்பும் சிறப்பும் மூலம் வெற்றி"
- **PRIDE (பெருமை)**: "Proud Service, Trusted Relationships" / "பெருமையான சேவை, நம்பகமான உறவுகள்"`;
      }
      return `Welcome to the **Madras Logistics AI Assistant**. I can help you search our operational database. Try asking:
- *"What is our total revenue?"*
- *"Show active cash route security status"*
- *"List current supply chain risks"*
- *"Who is the most productive driver?"*
- *"Show brand philosophy values"*`;
    }
  }
};
