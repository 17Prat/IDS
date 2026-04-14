/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Packet {
  id: string;
  timestamp: Date;
  sourceIp: string;
  destIp: string;
  protocol: 'TCP' | 'UDP' | 'ICMP' | 'HTTP' | 'HTTPS';
  port: number;
  size: number;
  status: 'allowed' | 'blocked' | 'flagged';
  payload?: string;
}

export interface Alert {
  id: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high' | 'critical';
  type: string;
  description: string;
  sourceIp: string;
  targetIp: string;
  payload?: string;
}

const IPS = [
  '192.168.1.1', '192.168.1.15', '10.0.0.5', '172.16.0.10',
  '45.33.22.11', '8.8.8.8', '1.1.1.1', '185.199.108.153'
];

const PROTOCOLS = ['TCP', 'UDP', 'ICMP', 'HTTP', 'HTTPS'] as const;

export function generatePacket(): Packet {
  const protocol = PROTOCOLS[Math.floor(Math.random() * PROTOCOLS.length)];
  const statusRand = Math.random();
  let status: Packet['status'] = 'allowed';
  if (statusRand > 0.95) status = 'blocked';
  else if (statusRand > 0.9) status = 'flagged';

  return {
    id: Math.random().toString(36).substring(7),
    timestamp: new Date(),
    sourceIp: IPS[Math.floor(Math.random() * IPS.length)],
    destIp: IPS[Math.floor(Math.random() * IPS.length)],
    protocol,
    port: Math.floor(Math.random() * 65535),
    size: Math.floor(Math.random() * 1500),
    status,
    payload: status !== 'allowed' ? 'GET /admin?id=1 OR 1=1 --' : undefined
  };
}

export const THREAT_TYPES = [
  { type: 'SQL Injection', severity: 'critical', desc: 'Suspicious SQL syntax detected in HTTP parameters.' },
  { type: 'Brute Force', severity: 'high', desc: 'Multiple failed login attempts from a single source.' },
  { type: 'Port Scan', severity: 'medium', desc: 'Sequential connection attempts across multiple ports.' },
  { type: 'DDoS Attempt', severity: 'high', desc: 'Unusual volume of traffic targeting a single endpoint.' },
  { type: 'Malware Callback', severity: 'critical', desc: 'Outbound connection to known malicious C2 server.' }
] as const;

export function generateAlert(): Alert {
  const threat = THREAT_TYPES[Math.floor(Math.random() * THREAT_TYPES.length)];
  return {
    id: Math.random().toString(36).substring(7),
    timestamp: new Date(),
    severity: threat.severity,
    type: threat.type,
    description: threat.desc,
    sourceIp: IPS[Math.floor(Math.random() * IPS.length)],
    targetIp: IPS[Math.floor(Math.random() * IPS.length)],
    payload: 'Raw payload data: ' + btoa(Math.random().toString()).substring(0, 32)
  };
}
