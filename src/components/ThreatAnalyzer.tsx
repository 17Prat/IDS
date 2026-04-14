/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Alert } from '@/src/lib/mockData';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, Loader2, ShieldAlert, Terminal } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ThreatAnalyzerProps {
  alert: Alert | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ThreatAnalyzer({ alert, isOpen, onClose }: ThreatAnalyzerProps) {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const analyzeThreat = async () => {
    if (!alert) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `As a cybersecurity expert, analyze this IDS alert and provide a concise technical breakdown, potential impact, and recommended mitigation steps.
        
        Alert Type: ${alert.type}
        Severity: ${alert.severity}
        Description: ${alert.description}
        Source IP: ${alert.sourceIp}
        Target IP: ${alert.targetIp}
        Payload: ${alert.payload || 'N/A'}`,
      });
      setAnalysis(response.text);
    } catch (error) {
      console.error("Analysis failed:", error);
      setAnalysis("Failed to generate analysis. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    if (isOpen) {
      setAnalysis(null);
    }
  }, [isOpen]);

  if (!alert) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] bg-zinc-950 border-zinc-800 text-zinc-100">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <ShieldAlert className="w-5 h-5 text-red-500" />
            <DialogTitle className="text-xl font-mono uppercase tracking-tight">Threat Analysis</DialogTitle>
          </div>
          <DialogDescription className="text-zinc-400 font-mono text-xs">
            Incident ID: {alert.id} | {alert.timestamp.toISOString()}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 my-4">
          <div className="p-3 rounded bg-zinc-900 border border-zinc-800">
            <span className="text-[10px] uppercase text-zinc-500 font-bold block mb-1">Source IP</span>
            <span className="font-mono text-sm">{alert.sourceIp}</span>
          </div>
          <div className="p-3 rounded bg-zinc-900 border border-zinc-800">
            <span className="text-[10px] uppercase text-zinc-500 font-bold block mb-1">Target IP</span>
            <span className="font-mono text-sm">{alert.targetIp}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-bold uppercase text-zinc-500 mb-2 flex items-center gap-2">
              <Terminal className="w-3 h-3" /> Raw Payload Data
            </h4>
            <div className="p-3 rounded bg-black border border-zinc-800 font-mono text-[11px] break-all text-green-500/80">
              {alert.payload || "No payload captured."}
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-4">
            {!analysis && !loading && (
              <Button 
                onClick={analyzeThreat} 
                className="w-full bg-zinc-100 text-zinc-950 hover:bg-zinc-300 font-bold uppercase text-xs tracking-widest"
              >
                <Brain className="w-4 h-4 mr-2" /> Run AI Threat Intelligence
              </Button>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center py-8 text-zinc-500">
                <Loader2 className="w-8 h-8 animate-spin mb-2" />
                <span className="text-xs font-mono uppercase animate-pulse">Analyzing attack patterns...</span>
              </div>
            )}

            {analysis && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase text-zinc-500 flex items-center gap-2">
                    <Brain className="w-3 h-3 text-purple-400" /> AI Insights
                  </h4>
                  <Badge variant="outline" className="text-[9px] border-purple-500/50 text-purple-400">GEMINI-3-FLASH</Badge>
                </div>
                <ScrollArea className="h-[200px] w-full rounded border border-zinc-800 bg-zinc-900/50 p-4">
                  <div className="text-sm leading-relaxed font-sans text-zinc-300 whitespace-pre-wrap">
                    {analysis}
                  </div>
                </ScrollArea>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
