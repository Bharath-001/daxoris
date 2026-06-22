// ============================================================
// Cloud Architecture SVG Diagram — Client Component
// Interactive dark-themed multi-cloud schematic:
//   • Load Balancers → VPCs → Zero-Trust Proxy nodes
//   • Hover animations via Tailwind transitions + CSS filters
//   • Full ARIA: role="img" + aria-label for screen readers
// ============================================================

'use client';

import React, { useState } from 'react';

interface SvgNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  type: 'loadbalancer' | 'vpc' | 'zerotrust' | 'database' | 'cloud';
}

interface SvgConnection {
  from: string;
  to: string;
  animated?: boolean;
}

// Node definitions for the multi-cloud architecture
const NODES: SvgNode[] = [
  // Top layer — Cloud Providers
  { id: 'aws', label: 'AWS', sublabel: 'us-east-1', x: 100, y: 60, type: 'cloud' },
  { id: 'gcp', label: 'GCP', sublabel: 'us-central1', x: 340, y: 60, type: 'cloud' },
  { id: 'azure', label: 'Azure', sublabel: 'eastus', x: 580, y: 60, type: 'cloud' },

  // Middle layer — Load Balancers
  { id: 'lb1', label: 'LB-Primary', sublabel: 'Global ALB', x: 100, y: 200, type: 'loadbalancer' },
  { id: 'lb2', label: 'LB-Secondary', sublabel: 'Regional NLB', x: 580, y: 200, type: 'loadbalancer' },

  // Zero Trust Proxy layer
  { id: 'zt1', label: 'Zero Trust', sublabel: 'BeyondCorp Proxy', x: 220, y: 320, type: 'zerotrust' },
  { id: 'zt2', label: 'Zero Trust', sublabel: 'Identity Proxy', x: 460, y: 320, type: 'zerotrust' },

  // VPC layer
  { id: 'vpc1', label: 'VPC-PROD', sublabel: '10.0.0.0/16', x: 100, y: 440, type: 'vpc' },
  { id: 'vpc2', label: 'VPC-STAGE', sublabel: '10.1.0.0/16', x: 340, y: 440, type: 'vpc' },
  { id: 'vpc3', label: 'VPC-DR', sublabel: '10.2.0.0/16', x: 580, y: 440, type: 'vpc' },

  // Database layer
  { id: 'db1', label: 'DB-Primary', sublabel: 'RDS Multi-AZ', x: 160, y: 560, type: 'database' },
  { id: 'db2', label: 'DB-Replica', sublabel: 'Cross-Region', x: 520, y: 560, type: 'database' },
];

const CONNECTIONS: SvgConnection[] = [
  // Cloud → LB
  { from: 'aws', to: 'lb1', animated: true },
  { from: 'gcp', to: 'lb1' },
  { from: 'gcp', to: 'lb2' },
  { from: 'azure', to: 'lb2', animated: true },
  // LB → Zero Trust
  { from: 'lb1', to: 'zt1', animated: true },
  { from: 'lb2', to: 'zt2', animated: true },
  { from: 'lb1', to: 'zt2' },
  { from: 'lb2', to: 'zt1' },
  // ZT → VPC
  { from: 'zt1', to: 'vpc1', animated: true },
  { from: 'zt1', to: 'vpc2' },
  { from: 'zt2', to: 'vpc2' },
  { from: 'zt2', to: 'vpc3', animated: true },
  // VPC → DB
  { from: 'vpc1', to: 'db1', animated: true },
  { from: 'vpc3', to: 'db2', animated: true },
  { from: 'db1', to: 'db2' }, // replication
];

// Color map by node type
const NODE_COLORS: Record<SvgNode['type'], { fill: string; stroke: string; icon: string }> = {
  cloud: { fill: '#1a2236', stroke: '#10B981', icon: '☁' },
  loadbalancer: { fill: '#1a2236', stroke: '#3B82F6', icon: '⚖' },
  zerotrust: { fill: '#1a2236', stroke: '#F59E0B', icon: '🔒' },
  vpc: { fill: '#1a2236', stroke: '#8B5CF6', icon: '⬡' },
  database: { fill: '#1a2236', stroke: '#EC4899', icon: '⊗' },
};

const NODE_TYPE_LABELS: Record<SvgNode['type'], string> = {
  cloud: 'Cloud Provider',
  loadbalancer: 'Load Balancer',
  zerotrust: 'Zero-Trust Proxy',
  vpc: 'Virtual Private Cloud',
  database: 'Database Cluster',
};

// Get x,y coords for a node by id
const getNodePos = (id: string): { x: number; y: number } => {
  const node = NODES.find((n) => n.id === id);
  return node ? { x: node.x, y: node.y } : { x: 0, y: 0 };
};

/**
 * CloudArchitectureSVG — Client Component
 * Interactive multi-cloud architecture diagram with hover animations.
 */
export default function CloudArchitectureSVG(): React.JSX.Element {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [focusedNode, setFocusedNode] = useState<string | null>(null);

  const activeNode = hoveredNode ?? focusedNode;

  return (
    <div
      className="relative w-full"
      role="img"
      aria-label="Interactive multi-cloud architecture diagram showing Load Balancers connected to Zero-Trust Proxy points and Virtual Private Clouds"
    >
      {/* Glow ambient background */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, rgba(16,185,129,0.06) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-4 px-2" role="list" aria-label="Architecture diagram legend">
        {(Object.entries(NODE_TYPE_LABELS) as [SvgNode['type'], string][]).map(([type, label]) => (
          <div key={type} className="flex items-center gap-1.5" role="listitem">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: NODE_COLORS[type].stroke }}
              aria-hidden="true"
            />
            <span className="text-xs text-[#6B7280]">{label}</span>
          </div>
        ))}
      </div>

      {/* SVG Diagram */}
      <svg
        viewBox="0 0 700 640"
        className="w-full h-auto"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          {/* Animated gradient for connection lines */}
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.4" />
          </linearGradient>

          <linearGradient id="animLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#10B981" stopOpacity="0.6">
              <animate attributeName="offset" values="0;1" dur="2s" repeatCount="indefinite" />
            </stop>
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.15" />
          </linearGradient>

          {/* Drop shadow filter for hovered nodes */}
          <filter id="glowFilter" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feFlood floodColor="#10B981" floodOpacity="0.4" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="glow" />
            <feComposite in="SourceGraphic" in2="glow" operator="over" />
          </filter>
        </defs>

        {/* Connection Lines */}
        {CONNECTIONS.map((conn, i) => {
          const from = getNodePos(conn.from);
          const to = getNodePos(conn.to);
          const isActive =
            activeNode === conn.from || activeNode === conn.to;

          return (
            <line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isActive ? '#10B981' : conn.animated ? 'url(#lineGrad)' : 'rgba(249,250,251,0.08)'}
              strokeWidth={isActive ? 2 : conn.animated ? 1.5 : 1}
              strokeDasharray={conn.animated ? '6 4' : undefined}
              opacity={isActive ? 1 : 0.7}
              style={{ transition: 'all 0.2s ease' }}
            >
              {conn.animated && (
                <animate
                  attributeName="stroke-dashoffset"
                  values="0;-20"
                  dur="1.5s"
                  repeatCount="indefinite"
                />
              )}
            </line>
          );
        })}

        {/* Nodes */}
        {NODES.map((node) => {
          const colors = NODE_COLORS[node.type];
          const isActive = activeNode === node.id;

          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              className="svg-node"
              role="button"
              tabIndex={0}
              aria-label={`${node.label}: ${node.sublabel ?? ''} — ${NODE_TYPE_LABELS[node.type]}`}
              aria-pressed={isActive}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              onFocus={() => setFocusedNode(node.id)}
              onBlur={() => setFocusedNode(null)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setFocusedNode(node.id === focusedNode ? null : node.id);
                }
              }}
              style={{ cursor: 'pointer', outline: 'none' }}
            >
              {/* Outer glow ring (visible on hover) */}
              {isActive && (
                <circle
                  r={38}
                  fill="none"
                  stroke={colors.stroke}
                  strokeWidth="1"
                  opacity="0.3"
                >
                  <animate
                    attributeName="r"
                    values="34;42;34"
                    dur="1.5s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.3;0.1;0.3"
                    dur="1.5s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              {/* Node background */}
              <rect
                x={-38}
                y={-28}
                width={76}
                height={56}
                rx={10}
                fill={colors.fill}
                stroke={isActive ? colors.stroke : `${colors.stroke}55`}
                strokeWidth={isActive ? 1.5 : 1}
                filter={isActive ? 'url(#nodeGlow)' : undefined}
                style={{ transition: 'all 0.2s ease' }}
              />

              {/* Label */}
              <text
                textAnchor="middle"
                y={-8}
                fill={isActive ? '#F9FAFB' : '#D1D5DB'}
                fontSize="10"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
                style={{ transition: 'fill 0.2s ease', userSelect: 'none' }}
              >
                {node.label}
              </text>

              {/* Sublabel */}
              {node.sublabel && (
                <text
                  textAnchor="middle"
                  y={8}
                  fill={colors.stroke}
                  fontSize="7.5"
                  fontWeight="500"
                  fontFamily="Inter, sans-serif"
                  opacity={isActive ? 1 : 0.7}
                  style={{ userSelect: 'none' }}
                >
                  {node.sublabel}
                </text>
              )}

              {/* Status indicator dot */}
              <circle
                cx={32}
                cy={-22}
                r={4}
                fill="#10B981"
              >
                <animate
                  attributeName="opacity"
                  values="1;0.3;1"
                  dur={`${2 + Math.random()}s`}
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          );
        })}
      </svg>

      {/* Node Detail Tooltip */}
      {activeNode && (() => {
        const node = NODES.find((n) => n.id === activeNode);
        if (!node) return null;
        const colors = NODE_COLORS[node.type];
        return (
          <div
            className="absolute bottom-4 right-4 glass-card p-3 pointer-events-none"
            style={{ border: `1px solid ${colors.stroke}44` }}
            role="tooltip"
          >
            <p className="text-xs font-semibold" style={{ color: colors.stroke }}>
              {NODE_TYPE_LABELS[node.type]}
            </p>
            <p className="text-sm font-bold text-[#F9FAFB] mt-0.5">{node.label}</p>
            {node.sublabel && (
              <p className="text-xs text-[#9CA3AF] mt-0.5">{node.sublabel}</p>
            )}
          </div>
        );
      })()}
    </div>
  );
}
