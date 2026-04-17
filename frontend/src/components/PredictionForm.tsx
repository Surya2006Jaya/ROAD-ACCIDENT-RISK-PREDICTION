"use client";

import { useState } from "react";
import { ShieldAlert, CheckCircle2, AlertOctagon, AlertTriangle, Loader2 } from "lucide-react";

export default function PredictionForm() {
  const [formData, setFormData] = useState({
    Weather: 0,
    Road_Type: 0,
    Traffic_Density: 0,
    Time_of_Day: 12,
    Location: 0,
    Vehicle_Type: 0,
    Driver_Behavior: 0
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("http://localhost:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel p-6 flex flex-col border-t-4 border-t-neon-blue">
      <div className="flex items-center gap-2 mb-6">
        <ShieldAlert className="w-5 h-5 text-neon-blue" />
        <h2 className="text-lg font-semibold tracking-wide">Live Risk Assessment</h2>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Row 1 */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-400">Weather Condition</label>
          <select 
            className="bg-dark-200 border border-dark-100 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-neon-blue transition-colors appearance-none"
            value={formData.Weather}
            onChange={(e) => setFormData({...formData, Weather: parseInt(e.target.value)})}
          >
            <option value={0}>Clear</option>
            <option value={1}>Cloudy</option>
            <option value={2}>Rain</option>
            <option value={3}>Snow</option>
            <option value={4}>Fog</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-400">Traffic Density</label>
          <select 
            className="bg-dark-200 border border-dark-100 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-neon-blue transition-colors appearance-none"
            value={formData.Traffic_Density}
            onChange={(e) => setFormData({...formData, Traffic_Density: parseInt(e.target.value)})}
          >
            <option value={0}>Low</option>
            <option value={1}>Medium</option>
            <option value={2}>High</option>
          </select>
        </div>

        {/* Row 2 */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-400">Road Type</label>
          <select 
            className="bg-dark-200 border border-dark-100 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-neon-blue transition-colors appearance-none"
            value={formData.Road_Type}
            onChange={(e) => setFormData({...formData, Road_Type: parseInt(e.target.value)})}
          >
            <option value={0}>Highway</option>
            <option value={1}>City Street</option>
            <option value={2}>Rural</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-400">Location Area</label>
          <select 
            className="bg-dark-200 border border-dark-100 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-neon-blue transition-colors appearance-none"
            value={formData.Location}
            onChange={(e) => setFormData({...formData, Location: parseInt(e.target.value)})}
          >
            <option value={0}>Urban</option>
            <option value={1}>Suburban</option>
            <option value={2}>Residential</option>
            <option value={3}>Industrial</option>
            <option value={4}>Remote</option>
          </select>
        </div>

        {/* Row 3 */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-400">Vehicle Type</label>
          <select 
            className="bg-dark-200 border border-dark-100 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-neon-blue transition-colors appearance-none"
            value={formData.Vehicle_Type}
            onChange={(e) => setFormData({...formData, Vehicle_Type: parseInt(e.target.value)})}
          >
            <option value={0}>Sedan</option>
            <option value={1}>SUV</option>
            <option value={2}>Truck</option>
            <option value={3}>Motorcycle</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-400">Driver Behavior</label>
          <select 
            className="bg-dark-200 border border-dark-100 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-neon-blue transition-colors appearance-none"
            value={formData.Driver_Behavior}
            onChange={(e) => setFormData({...formData, Driver_Behavior: parseInt(e.target.value)})}
          >
            <option value={0}>Normal Driving</option>
            <option value={1}>Aggressive / Speeding</option>
            <option value={2}>Drowsy / Distracted</option>
          </select>
        </div>

        {/* Row 4 - Full Width */}
        <div className="flex flex-col gap-1 md:col-span-2 mt-2">
          <label className="text-xs text-gray-400 font-medium">Time of Day (Hour: {formData.Time_of_Day}:00)</label>
          <input 
            type="range" min="0" max="23" 
            className="w-full h-1.5 bg-dark-200 rounded-lg appearance-none cursor-pointer accent-neon-blue mt-2"
            value={formData.Time_of_Day}
            onChange={(e) => setFormData({...formData, Time_of_Day: parseInt(e.target.value)})}
          />
          <div className="flex justify-between text-[10px] text-gray-500 mt-1 uppercase font-bold tracking-wider">
            <span>12 AM</span><span>12 PM</span><span>11 PM</span>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="mt-4 md:col-span-2 w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold py-3.5 rounded-lg hover:opacity-90 transition-all flex justify-center items-center shadow-[0_0_15px_rgba(0,243,255,0.3)] hover:shadow-[0_0_20px_rgba(0,243,255,0.5)] uppercase tracking-widest text-sm"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Run AI Prediction"}
        </button>
      </form>

      {/* Results Section */}
      {result && (
        <div className="mt-8 p-5 rounded-xl flex flex-col gap-4 border transition-all animate-in fade-in slide-in-from-bottom-4 shadow-xl" style={{
          backgroundColor: result.Risk_Level === 'High Risk' ? 'rgba(255, 0, 127, 0.1)' : result.Risk_Level === 'Medium Risk' ? 'rgba(255, 170, 0, 0.1)' : 'rgba(0, 255, 0, 0.1)',
          borderColor: result.Risk_Level === 'High Risk' ? '#ff007f' : result.Risk_Level === 'Medium Risk' ? '#ffaa00' : '#00ff00'
        }}>
          <div className="flex items-center justify-between border-b border-dark-100 pb-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-dark-200 rounded-full" style={{ color: result.Risk_Level === 'High Risk' ? '#ff007f' : result.Risk_Level === 'Medium Risk' ? '#ffaa00' : '#00ff00' }}>
                {result.Risk_Level === 'High Risk' ? <AlertOctagon className="w-8 h-8" /> 
                : result.Risk_Level === 'Medium Risk' ? <AlertTriangle className="w-8 h-8" />
                : <CheckCircle2 className="w-8 h-8" />}
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">AI Assessment Result</p>
                <h3 className="text-2xl font-black uppercase tracking-wide flex items-center gap-2 mt-1" style={{ color: result.Risk_Level === 'High Risk' ? '#ff007f' : result.Risk_Level === 'Medium Risk' ? '#ffaa00' : '#00ff00' }}>
                  {result.Risk_Level === 'High Risk' ? '🔴' : result.Risk_Level === 'Medium Risk' ? '🟡' : '🟢'} {result.Risk_Level}
                </h3>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Model Confidence</p>
              <p className="text-3xl font-mono font-bold text-white">{result.Probability_Score.toFixed(0)}%</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-4 mt-2">
            <div className="bg-dark-200/50 p-3 rounded-lg border border-dark-100">
              <p className="text-xs text-gray-400 font-bold uppercase mb-2">Reason:</p>
              <ul className="flex flex-col gap-1">
                {result.Reasons?.map((reason: string, idx: number) => (
                  <li key={idx} className="text-sm text-gray-200 flex items-center gap-2">
                    <span className="text-neon-blue">✔</span> {reason}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-dark-200/50 p-3 rounded-lg border border-dark-100">
              <p className="text-xs text-gray-400 font-bold uppercase mb-2">Suggestion:</p>
              <ul className="flex flex-col gap-1">
                {result.Recommendations?.map((rec: string, idx: number) => (
                  <li key={idx} className="text-sm font-medium text-white flex items-center gap-2">
                    <span className="text-neon-purple">➜</span> {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
