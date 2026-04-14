/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Packet, Alert, generatePacket, generateAlert } from '@/src/lib/mockData';
import { TrafficMonitor } from '@/src/components/TrafficMonitor';
import { AlertPanel } from '@/src/components/AlertPanel';
import { TrafficChart } from '@/src/components/TrafficChart';
import { ThreatAnalyzer } from '@/src/components/ThreatAnalyzer';
import { NetworkTopology } from '@/src/components/NetworkTopology';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, Activity, Zap, Globe, Lock, Settings } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export default function App() {
  const [packets, setPackets] = useState<Packet[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [chartData, setChartData] = useState<{ time: string; allowed: number; blocked: number }[]>([]);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [isAnalyzerOpen, setIsAnalyzerOpen] = useState(false);

  // Initialize data
  useEffect(() => {
    const initialPackets = Array.from({ length: 20 }, generatePacket);
    const initialAlerts = Array.from({ length: 5 }, generateAlert);
    setPackets(initialPackets);
    setAlerts(initialAlerts);

    const initialChartData = Array.from({ length: 20 }, (_, i) => ({
      time: new Date(Date.now() - (20 - i) * 5000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      allowed: Math.floor(Math.random() * 100) + 50,
      blocked: Math.floor(Math.random() * 10),
    }));
    setChartData(initialChartData);
  }, []);

  // Simulation loop
  useEffect(() => {
    const interval = setInterval(() => {
      // Add new packet
      const newPacket = generatePacket();
      setPackets(prev => [newPacket, ...prev].slice(0, 50));

      // Randomly add alert
      if (Math.random() > 0.98) {
        setAlerts(prev => [generateAlert(), ...prev].slice(0, 20));
      }

      // Update chart data every 5 seconds
      if (Date.now() % 5000 < 1000) {
        setChartData(prev => {
          const last = prev[prev.length - 1];
          const nextTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          if (last.time === nextTime) return prev;
          
          return [...prev.slice(1), {
            time: nextTime,
            allowed: Math.floor(Math.random() * 100) + 50,
            blocked: Math.floor(Math.random() * 10),
          }];
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSelectAlert = useCallback((alert: Alert) => {
    setSelectedAlert(alert);
    setIsAnalyzerOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-zinc-100 selection:text-zinc-950">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-zinc-100 rounded flex items-center justify-center">
              <Shield className="w-5 h-5 text-zinc-950" />
            </div>
            <div>
              <h1 className="text-sm font-bold uppercase tracking-widest">Sentinel IDS</h1>
              <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-tighter">Network Intrusion Detection System v4.2.0</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-[11px] font-bold uppercase tracking-widest text-zinc-100 hover:text-zinc-400 transition-colors">Dashboard</a>
            <a href="#" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-100 transition-colors">Logs</a>
            <a href="#" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-100 transition-colors">Policies</a>
            <a href="#" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-100 transition-colors">Nodes</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-mono text-zinc-400 uppercase">System Nominal</span>
            </div>
            <Settings className="w-4 h-4 text-zinc-500 cursor-pointer hover:text-zinc-100 transition-colors" />
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 grid grid-cols-12 gap-4">
        {/* Left Column: Stats & Chart */}
        <div className="col-span-12 lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard title="Total Traffic" value="1.2 GB" subValue="+12% vs last hour" icon={<Activity className="w-4 h-4" />} />
            <StatCard title="Active Nodes" value="142" subValue="6 Gateways active" icon={<Globe className="w-4 h-4" />} />
            <StatCard title="Threats Blocked" value="1,042" subValue="Last 24 hours" icon={<Zap className="w-4 h-4" />} />
            <StatCard title="Security Score" value="98%" subValue="Critical patch pending" icon={<Lock className="w-4 h-4" />} />
          </div>

          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader className="flex flex-row items-center justify-between py-3">
              <CardTitle className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">Traffic Throughput (Packets/sec)</CardTitle>
              <Tabs defaultValue="1h" className="w-[180px]">
                <TabsList className="bg-zinc-950 border border-zinc-800 h-7">
                  <TabsTrigger value="1h" className="text-[9px] h-5 uppercase">1h</TabsTrigger>
                  <TabsTrigger value="6h" className="text-[9px] h-5 uppercase">6h</TabsTrigger>
                  <TabsTrigger value="24h" className="text-[9px] h-5 uppercase">24h</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent className="h-[250px] pt-0">
              <TrafficChart data={chartData} />
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-zinc-900/50 border-zinc-800 h-[350px] flex flex-col">
              <TrafficMonitor packets={packets} />
            </Card>
            <Card className="bg-zinc-900/50 border-zinc-800 h-[350px] flex flex-col p-0 overflow-hidden">
               <div className="px-4 py-2 border-b border-zinc-800 bg-muted/30">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  Network Topology
                </h3>
              </div>
              <div className="flex-1 relative">
                <NetworkTopology />
              </div>
            </Card>
          </div>
        </div>

        {/* Right Column: Alerts */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <Card className="bg-zinc-900/50 border-zinc-800 h-[calc(100vh-120px)] sticky top-20 flex flex-col">
            <AlertPanel alerts={alerts} onSelectAlert={handleSelectAlert} />
          </Card>
        </div>
      </main>

      <ThreatAnalyzer 
        alert={selectedAlert} 
        isOpen={isAnalyzerOpen} 
        onClose={() => setIsAnalyzerOpen(false)} 
      />

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-8 py-6 bg-zinc-950">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono text-zinc-500 uppercase">© 2026 Sentinel Security Systems</span>
            <Separator orientation="vertical" className="h-3 bg-zinc-800" />
            <span className="text-[10px] font-mono text-zinc-500 uppercase">Privacy Policy</span>
            <Separator orientation="vertical" className="h-3 bg-zinc-800" />
            <span className="text-[10px] font-mono text-zinc-500 uppercase">Terms of Service</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-zinc-500 uppercase">Connected to:</span>
            <Badge variant="outline" className="text-[9px] font-mono border-zinc-700 text-zinc-400 uppercase tracking-tighter">US-EAST-1-GATEWAY-04</Badge>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StatCard({ title, value, subValue, icon }: { title: string; value: string; subValue: string; icon: React.ReactNode }) {
  return (
    <Card className="bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 transition-colors">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500">{title}</span>
          <div className="text-zinc-500">{icon}</div>
        </div>
        <div className="text-2xl font-bold tracking-tight mb-1">{value}</div>
        <div className="text-[10px] font-mono text-zinc-500 uppercase">{subValue}</div>
      </CardContent>
    </Card>
  );
}
