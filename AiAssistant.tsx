import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { Send, Sparkles, AlertCircle, Compass, LineChart as ChartIcon, Brain } from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';

export const AiAssistant: React.FC = () => {
  const [forecast, setForecast] = useState<any[]>([]);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai', text: string }>>([
    { sender: 'ai', text: "Hello! I am the **Madras Logistics AI Coordinator**.\n\nYou can query me regarding corporate finances, operational statuses, cash route risks, and driver metrics. Try asking:\n- *'Show revenue performance'*\n- *'What is our top driver performance?'*\n- *'Show active cash routes status'*" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [loadingChat, setLoadingChat] = useState(false);
  const [loadingForecast, setLoadingForecast] = useState(true);

  useEffect(() => {
    const loadForecast = async () => {
      try {
        const data = await api.getAiForecast();
        setForecast(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingForecast(false);
      }
    };
    loadForecast();
  }, []);

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setLoadingChat(true);

    try {
      const reply = await api.askAi(userMsg);
      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'ai', text: "Error connecting to AI engine. Please verify connection." }]);
    } finally {
      setLoadingChat(false);
    }
  };

  const aiInsights = [
    { type: 'opportunity', title: 'Route Optimization Opportunity', text: 'AI models predict a 14% fuel cost saving by consolidating Chennai-to-Bengaluru freight manifests into bi-weekly bulk slots.' },
    { type: 'warning', title: 'Delay Risk Detected (Monsoon)', text: 'Weather alerts in southern India indicate Salem highway route SH-1005 has an 82% delay risk. Recommended bypass: Route via NH-44.' },
    { type: 'insight', title: 'Cash Volume Dispatch Alert', text: 'Secure banking analytics indicate an unusual cash volume surge in SBI Chennai Main. Security levels recommended to HIGH.' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-indigo-100 to-cyan-200 bg-clip-text text-transparent">
          AI Smart Intelligence Panel
        </h2>
        <p className="text-sm text-slate-400">Review predictive shipment volumes, automated business insights, and chat with the BI Assistant</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Forecasting & Insights */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Forecasting Chart */}
          <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl" />
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <ChartIcon className="w-5 h-5 text-indigo-400" />
              AI Predictive Shipment volume &amp; Revenue Growth
            </h3>
            
            {loadingForecast ? (
              <div className="flex items-center justify-center h-64">
                <div className="border-4 border-indigo-500/20 border-t-indigo-500 w-8 h-8 rounded-full animate-spin" />
              </div>
            ) : (
              <div className="h-64 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={forecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorFc" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="period" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }} />
                    <Legend />
                    <Area type="monotone" dataKey="revenue" name="Projected Revenue (₹K)" stroke="#06b6d4" fillOpacity={1} fill="url(#colorFc)" strokeWidth={2.5} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* AI Insights Lists */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Brain className="w-5 h-5 text-cyan-400" />
              Automated Business Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {aiInsights.map((ins, idx) => (
                <div key={idx} className="glass-panel rounded-xl p-4 border-l-4 border-l-cyan-400 flex flex-col justify-between space-y-2 text-xs">
                  <div className="flex items-center gap-1.5 text-cyan-400 font-bold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    {ins.title}
                  </div>
                  <p className="text-slate-300 font-semibold leading-relaxed flex-1">{ins.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Chat Assistant */}
        <div className="glass-panel rounded-2xl p-4 flex flex-col h-[520px] justify-between relative overflow-hidden border border-white/5">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-400" />
            AI Operations Coordinator
          </h3>

          {/* Messages display */}
          <div className="flex-1 overflow-y-auto my-3 space-y-3 pr-1 text-xs leading-relaxed">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl ${
                  msg.sender === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-600/10 font-medium'
                    : 'bg-slate-900/60 border border-slate-850 text-slate-200 rounded-tl-none font-semibold'
                }`}>
                  {msg.text.split('\n').map((line, lIdx) => (
                    <p key={lIdx} className={lIdx > 0 ? "mt-1.5" : ""}>
                      {line.replace(/\*\*(.*?)\*\*/g, '$1')} {/* Simple bold replacer */}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            {loadingChat && (
              <div className="flex justify-start">
                <div className="bg-slate-900/60 border border-slate-850 p-3 rounded-2xl rounded-tl-none text-slate-400">
                  <span className="flex gap-1 items-center">
                    Thinking<span className="animate-pulse">...</span>
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Form chat input */}
          <form onSubmit={handleSendChat} className="flex gap-2 border-t border-slate-850 pt-3">
            <input
              type="text"
              required
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask: 'Show total revenue'..."
              className="flex-1 px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 text-xs"
            />
            <button
              type="submit"
              disabled={loadingChat}
              className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
