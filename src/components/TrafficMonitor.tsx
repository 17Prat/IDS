/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Packet } from '@/src/lib/mockData';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface TrafficMonitorProps {
  packets: Packet[];
}

export function TrafficMonitor({ packets }: TrafficMonitorProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/30">
        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
          Live Traffic Stream
        </h3>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-mono text-muted-foreground uppercase">Monitoring</span>
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-0">
          <table className="w-full text-[11px] font-mono">
            <thead className="sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-10">
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="px-4 py-2 font-medium">Timestamp</th>
                <th className="px-4 py-2 font-medium">Source</th>
                <th className="px-4 py-2 font-medium">Destination</th>
                <th className="px-4 py-2 font-medium">Proto</th>
                <th className="px-4 py-2 font-medium">Port</th>
                <th className="px-4 py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {packets.map((packet) => (
                  <motion.tr
                    key={packet.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className={cn(
                      "border-b border-border/50 hover:bg-muted/50 transition-colors",
                      packet.status === 'blocked' && "bg-red-500/5",
                      packet.status === 'flagged' && "bg-yellow-500/5"
                    )}
                  >
                    <td className="px-4 py-1.5 text-muted-foreground">
                      {packet.timestamp.toLocaleTimeString([], { hour12: false, fractionalSecondDigits: 3 })}
                    </td>
                    <td className="px-4 py-1.5 font-medium">{packet.sourceIp}</td>
                    <td className="px-4 py-1.5 font-medium">{packet.destIp}</td>
                    <td className="px-4 py-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-muted text-[9px] font-bold">
                        {packet.protocol}
                      </span>
                    </td>
                    <td className="px-4 py-1.5 text-muted-foreground">{packet.port}</td>
                    <td className="px-4 py-1.5">
                      <Badge 
                        variant={packet.status === 'allowed' ? 'outline' : packet.status === 'blocked' ? 'destructive' : 'secondary'}
                        className="text-[9px] px-1.5 py-0 h-4 uppercase font-bold"
                      >
                        {packet.status}
                      </Badge>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </ScrollArea>
    </div>
  );
}
