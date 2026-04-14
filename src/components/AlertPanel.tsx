/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Alert } from '@/src/lib/mockData';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { ShieldAlert, ShieldCheck, ShieldX, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface AlertPanelProps {
  alerts: Alert[];
  onSelectAlert: (alert: Alert) => void;
}

export function AlertPanel({ alerts, onSelectAlert }: AlertPanelProps) {
  const getSeverityIcon = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical': return <ShieldX className="w-4 h-4 text-red-600" />;
      case 'high': return <ShieldAlert className="w-4 h-4 text-orange-500" />;
      case 'medium': return <Info className="w-4 h-4 text-yellow-500" />;
      case 'low': return <ShieldCheck className="w-4 h-4 text-blue-500" />;
    }
  };

  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical': return "border-l-red-600 bg-red-500/5";
      case 'high': return "border-l-orange-500 bg-orange-500/5";
      case 'medium': return "border-l-yellow-500 bg-yellow-500/5";
      case 'low': return "border-l-blue-500 bg-blue-500/5";
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/30">
        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
          Security Alerts
        </h3>
        <Badge variant="outline" className="text-[10px] font-mono">
          {alerts.length} ACTIVE
        </Badge>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-2">
          <AnimatePresence initial={false}>
            {alerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => onSelectAlert(alert)}
                className={cn(
                  "p-3 border border-border border-l-4 rounded-md cursor-pointer hover:brightness-110 transition-all",
                  getSeverityColor(alert.severity)
                )}
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center gap-2">
                    {getSeverityIcon(alert.severity)}
                    <span className="text-xs font-bold uppercase tracking-tight">{alert.type}</span>
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {alert.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground line-clamp-2 mb-2">
                  {alert.description}
                </p>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-muted-foreground">SRC: <span className="text-foreground">{alert.sourceIp}</span></span>
                  <Badge variant="outline" className="text-[9px] h-4 uppercase">
                    {alert.severity}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </ScrollArea>
    </div>
  );
}
