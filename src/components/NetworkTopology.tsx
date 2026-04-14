/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface Node extends d3.SimulationNodeDatum {
  id: string;
  type: 'server' | 'client' | 'gateway';
}

interface Link extends d3.SimulationLinkDatum<Node> {
  source: string;
  target: string;
  value: number;
}

export function NetworkTopology() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 400;
    const height = 300;

    const nodes: Node[] = [
      { id: 'Gateway', type: 'gateway' },
      { id: 'Server-01', type: 'server' },
      { id: 'Server-02', type: 'server' },
      { id: 'Client-A', type: 'client' },
      { id: 'Client-B', type: 'client' },
      { id: 'External', type: 'client' },
    ];

    const links: Link[] = [
      { source: 'Gateway', target: 'Server-01', value: 1 },
      { source: 'Gateway', target: 'Server-02', value: 1 },
      { source: 'Client-A', target: 'Gateway', value: 1 },
      { source: 'Client-B', target: 'Gateway', value: 1 },
      { source: 'External', target: 'Gateway', value: 1 },
    ];

    const svg = d3.select(svgRef.current)
      .attr('viewBox', `0 0 ${width} ${height}`);

    svg.selectAll('*').remove();

    const simulation = d3.forceSimulation<Node>(nodes)
      .force('link', d3.forceLink<Node, Link>(links).id(d => d.id).distance(80))
      .force('charge', d3.forceManyBody().strength(-200))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const link = svg.append('g')
      .attr('stroke', '#333')
      .attr('stroke-opacity', 0.6)
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke-width', 1);

    const node = svg.append('g')
      .selectAll('g')
      .data(nodes)
      .join('g');

    node.append('circle')
      .attr('r', 8)
      .attr('fill', d => {
        if (d.type === 'gateway') return '#f59e0b';
        if (d.type === 'server') return '#3b82f6';
        return '#6b7280';
      })
      .attr('stroke', '#fff')
      .attr('stroke-width', 1.5);

    node.append('text')
      .text(d => d.id)
      .attr('x', 12)
      .attr('y', 4)
      .attr('fill', '#999')
      .style('font-size', '10px')
      .style('font-family', 'monospace');

    simulation.on('tick', () => {
      link
        .attr('x1', d => (d.source as any).x)
        .attr('y1', d => (d.source as any).y)
        .attr('x2', d => (d.target as any).x)
        .attr('y2', d => (d.target as any).y);

      node
        .attr('transform', d => `translate(${d.x},${d.y})`);
    });

    return () => simulation.stop();
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center bg-black/20 rounded-lg border border-white/5">
      <svg ref={svgRef} className="w-full h-full max-h-[300px]" />
    </div>
  );
}
