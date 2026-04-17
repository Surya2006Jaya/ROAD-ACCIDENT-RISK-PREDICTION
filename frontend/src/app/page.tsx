import Dashboard from "@/components/Dashboard";
import Auth from "@/components/Auth";
import { AlertTriangle } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen p-6 md:p-12 lg:p-24 flex flex-col items-center">
      <div className="w-full max-w-7xl flex flex-col gap-8">
        
        {/* Header */}
        <header className="flex items-center justify-between glass-panel p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-neon-pink/20 rounded-xl">
              <AlertTriangle className="w-8 h-8 text-neon-pink" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-blue to-neon-purple">
                Accident Risk AI
              </h1>
              <p className="text-gray-400 text-sm mt-1">Real-time prediction & analysis system</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <span className="px-4 py-2 rounded-full bg-dark-200 border border-dark-100 text-sm font-medium">Model Status: <span className="text-green-400">Online</span></span>
            <span className="px-4 py-2 rounded-full bg-dark-200 border border-dark-100 text-sm font-medium">Data Sync: <span className="text-neon-blue">Live</span></span>
            <div className="h-6 w-px bg-dark-100 mx-2"></div>
            <Auth />
          </div>
        </header>

        {/* Main Content Dashboard */}
        <Dashboard />
        
      </div>
    </main>
  );
}
