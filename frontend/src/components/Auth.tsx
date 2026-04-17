"use client";

import { useState } from "react";
import { User, LogOut } from "lucide-react";

export default function Auth() {
  const [user, setUser] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setUser("Analyst");
    setIsModalOpen(false);
  };

  if (user) {
    return (
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-400">Welcome, <span className="text-neon-blue font-bold">{user}</span></span>
        <button onClick={() => setUser(null)} className="p-2 bg-dark-200 border border-dark-100 rounded-lg hover:bg-dark-100 transition">
          <LogOut className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    );
  }

  return (
    <>
      <button 
        onClick={() => setIsModalOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-purple text-white rounded-lg hover:opacity-90 font-medium text-sm transition"
      >
        <User className="w-4 h-4" /> Sign In
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="glass-panel p-8 w-full max-w-sm flex flex-col gap-6 animate-in zoom-in-95">
            <h2 className="text-2xl font-bold text-center">Analyst Login</h2>
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <input type="text" placeholder="Access Code (Any)" required className="bg-dark-200 border border-dark-100 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue" />
              <button type="submit" className="bg-neon-blue text-dark-300 font-bold py-3 rounded-lg hover:bg-opacity-90 transition">
                Authenticate
              </button>
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-sm text-gray-400 hover:text-white transition">Cancel</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
