"use client";

import { useEffect, useState } from "react";
import PredictionForm from "./PredictionForm";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie, Legend
} from "recharts";
import { History, Target } from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [metrics, setMetrics] = useState<any>(null);

  const fetchData = () => {
    fetch("http://localhost:8000/stats")
      .then((res) => res.json())
      .then((data) => {
        const monthly = data.monthly_accidents.map((val: number, idx: number) => ({
          month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][idx],
          accidents: val
        }));
        setStats({ ...data, monthly });
      }).catch(e => console.error(e));

    fetch("http://localhost:8000/history")
      .then((res) => res.json())
      .then((data) => setHistory(data))
      .catch(e => console.error(e));

    fetch("http://localhost:8000/metrics")
      .then((res) => res.json())
      .then((data) => setMetrics(data))
      .catch(e => console.error(e));
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 8000); // Poll every 8s
    return () => clearInterval(interval);
  }, []);

  const COLORS = ['#00f3ff', '#ffaa00', '#ff007f', '#9d4edd', '#4ade80'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
      
      {/* Metrics Row */}
      {metrics && (
        <div className="lg:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4 mb-2">
          {["accuracy", "precision", "recall", "f1_score"].map((metric, idx) => (
            <div key={metric} className="glass-panel p-4 flex items-center justify-between border-l-2 border-l-neon-blue">
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{metric.replace('_', ' ')}</p>
                <p className="text-xl font-bold font-mono mt-1">{(metrics[metric] * 100).toFixed(1)}%</p>
              </div>
              <Target className={`w-5 h-5 ${idx % 2 === 0 ? 'text-neon-blue' : 'text-neon-purple'} opacity-70`} />
            </div>
          ))}
        </div>
      )}

      {/* Left Column: Form & History */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <PredictionForm />

        {/* Prediction History DB View */}
        <div className="glass-panel p-5 flex flex-col flex-1 min-h-[300px] overflow-hidden">
          <div className="flex items-center justify-between mb-4 border-b border-dark-100 pb-3">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-neon-blue" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Prediction History DB</h2>
            </div>
            <span className="text-[10px] bg-dark-100 text-gray-300 px-2 py-1 rounded-full uppercase tracking-widest">Live</span>
          </div>
          
          <div className="flex flex-col gap-3 overflow-y-auto pr-2 custom-scrollbar" style={{maxHeight: '400px'}}>
            {history.length > 0 ? history.map((h, i) => (
              <div key={i} className="flex justify-between items-center text-sm p-3 rounded-lg border border-dark-100 bg-dark-200/50 hover:bg-dark-100 transition-colors">
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500 font-mono tracking-wider">{h.timestamp}</span>
                  <span className="font-bold text-white mt-0.5">{h.risk_level}</span>
                </div>
                <div className="flex items-center gap-2 bg-dark-300 px-3 py-1.5 rounded-full border border-dark-100">
                  <span className={`w-2 h-2 rounded-full shadow-[0_0_5px_currentColor] ${h.risk_level.includes('High') ? 'text-neon-pink bg-neon-pink' : h.risk_level.includes('Medium') ? 'text-yellow-500 bg-yellow-500' : 'text-green-500 bg-green-500'}`}></span>
                  <span className="font-mono text-xs font-bold">{h.probability.toFixed(0)}%</span>
                </div>
              </div>
            )) : <p className="text-xs text-gray-500 text-center py-8">Awaiting predictions...</p>}
          </div>
        </div>
      </div>

      {/* Right Column: Analytics & Charts */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        
        {/* Row 1: Line Chart & Pie Chart */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 h-[350px]">
          <div className="glass-panel p-5 flex flex-col h-full hover:border-neon-blue/50 transition-colors duration-500">
            <div className="flex flex-col mb-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-200">Trends: Days/Months</h2>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Historically reported accidents</p>
            </div>
            <div className="flex-1 w-full min-h-0">
              {stats ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats.monthly}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2d2d3d" vertical={false} />
                    <XAxis dataKey="month" stroke="#a1a1aa" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#a1a1aa" fontSize={10} tickLine={false} axisLine={false} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#151521', borderColor: '#2d2d3d', borderRadius: '8px', fontSize: '12px' }} itemStyle={{ color: '#00f3ff' }} />
                    <Line type="monotone" dataKey="accidents" stroke="#00f3ff" strokeWidth={3} dot={{ r: 0 }} activeDot={{ r: 6, fill: '#00f3ff' }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">Loading API data...</div>}
            </div>
          </div>

          <div className="glass-panel p-5 flex flex-col h-full hover:border-neon-purple/50 transition-colors duration-500">
            <div className="flex flex-col mb-2">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-200">Accident Causes</h2>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Primary contributing factors</p>
            </div>
            <div className="flex-1 w-full min-h-0">
              {stats ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={stats.accident_causes} cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={3} dataKey="value" cornerRadius={4} stroke="none">
                      {stats.accident_causes.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip contentStyle={{ backgroundColor: '#151521', borderColor: '#2d2d3d', borderRadius: '8px', fontSize: '12px' }} />
                    <Legend verticalAlign="bottom" height={24} iconType="circle" wrapperStyle={{ fontSize: '10px', color: '#a1a1aa', fontWeight: 'bold' }}/>
                  </PieChart>
                </ResponsiveContainer>
              ) : <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">Loading API data...</div>}
            </div>
          </div>
        </div>

        {/* Row 2: Bar Chart Heatmap */}
        <div className="glass-panel p-5 flex flex-col flex-1 min-h-[300px] hover:border-neon-pink/50 transition-colors duration-500">
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-200">High-Risk Conditions: Time Heatmap</h2>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Accidents correlated by hour</p>
            </div>
            <span className="text-[10px] font-bold text-dark-300 bg-neon-pink px-3 py-1.5 rounded-full uppercase tracking-widest animate-pulse shadow-[0_0_10px_rgba(255,0,127,0.5)]">Critcal Zone Analysis</span>
          </div>
          <div className="flex-1 w-full min-h-0">
            {stats ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.time_heatmap} margin={{top: 10, right: 0, left: -20, bottom: 0}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2d2d3d" vertical={false} />
                  <XAxis dataKey="hour" stroke="#a1a1aa" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#a1a1aa" fontSize={10} tickLine={false} axisLine={false} />
                  <RechartsTooltip cursor={{fill: '#1e1e2d'}} contentStyle={{ backgroundColor: '#151521', borderColor: '#2d2d3d', borderRadius: '8px', fontSize: '12px' }} />
                  <Bar dataKey="accidents" radius={[6, 6, 0, 0]}>
                    {stats.time_heatmap.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.accidents > 120 ? '#ff007f' : entry.accidents > 60 ? '#ffaa00' : '#1e1e2d'} stroke={entry.accidents <= 60 ? '#00f3ff' : 'none'} strokeWidth={1} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">Loading API data...</div>}
          </div>
        </div>

      </div>
    </div>
  );
}
