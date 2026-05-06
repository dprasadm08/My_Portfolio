'use client'

// Custom mini-visualization for each project type

export function BlockchainViz() {
  return (
    <svg viewBox="0 0 300 200" className="w-full h-full">
      <defs>
        <linearGradient id="bv1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={30 + i * 65}
            y={70}
            width="50"
            height="50"
            rx="4"
            fill="rgba(245,158,11,0.08)"
            stroke="#f59e0b"
            strokeWidth="1"
            opacity="0.7"
          >
            <animate attributeName="opacity" values="0.4;0.9;0.4" dur="3s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
          </rect>
          <text x={55 + i * 65} y={95} textAnchor="middle" fill="#fbbf24" fontSize="9" fontFamily="monospace">#{i + 1}</text>
          <text x={55 + i * 65} y={108} textAnchor="middle" fill="#a8a29e" fontSize="6" fontFamily="monospace">0x{(i * 1234).toString(16)}</text>
          {i < 3 && (
            <line x1={80 + i * 65} y1={95} x2={95 + i * 65} y2={95} stroke="url(#bv1)" strokeWidth="1.5" strokeDasharray="3 2">
              <animate attributeName="stroke-dashoffset" from="10" to="0" dur="1s" repeatCount="indefinite" />
            </line>
          )}
        </g>
      ))}
    </svg>
  )
}

export function StreamViz() {
  return (
    <svg viewBox="0 0 300 200" className="w-full h-full">
      <defs>
        <linearGradient id="sv1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {[60, 95, 130].map((y, i) => (
        <g key={i}>
          <line x1="20" y1={y} x2="280" y2={y} stroke="rgba(245,158,11,0.15)" strokeWidth="1" strokeDasharray="2 4" />
          {[0, 1, 2, 3, 4].map((j) => (
            <circle key={j} cx="20" cy={y} r="4" fill="#fbbf24" filter="url(#glow)">
              <animate attributeName="cx" from="20" to="280" dur={`${3 + i * 0.4}s`} begin={`${j * 0.6 + i * 0.2}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;1;0" dur={`${3 + i * 0.4}s`} begin={`${j * 0.6 + i * 0.2}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      ))}
      <rect x="10" y="50" width="20" height="100" rx="2" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="0.8" />
      <rect x="270" y="50" width="20" height="100" rx="2" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="0.8" />
      <text x="20" y="170" textAnchor="middle" fill="#a8a29e" fontSize="8" fontFamily="monospace">SOURCE</text>
      <text x="280" y="170" textAnchor="middle" fill="#a8a29e" fontSize="8" fontFamily="monospace">SINK</text>
    </svg>
  )
}

export function ChartViz() {
  const bars = [40, 65, 35, 80, 50, 95, 70, 88]
  return (
    <svg viewBox="0 0 300 200" className="w-full h-full">
      {bars.map((h, i) => (
        <g key={i}>
          <rect
            x={30 + i * 30}
            y={150 - h}
            width="20"
            height={h}
            rx="2"
            fill="rgba(245,158,11,0.2)"
            stroke="#f59e0b"
            strokeWidth="0.8"
          >
            <animate attributeName="height" from="0" to={h} dur="1.5s" begin={`${i * 0.1}s`} fill="freeze" />
            <animate attributeName="y" from="150" to={150 - h} dur="1.5s" begin={`${i * 0.1}s`} fill="freeze" />
            <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
          </rect>
        </g>
      ))}
      <line x1="20" y1="150" x2="280" y2="150" stroke="rgba(245,158,11,0.3)" strokeWidth="1" />
      <polyline
        points={bars.map((h, i) => `${40 + i * 30},${150 - h}`).join(' ')}
        fill="none"
        stroke="#fbbf24"
        strokeWidth="1.5"
        opacity="0.6"
      >
        <animate attributeName="stroke-dasharray" from="0 500" to="500 0" dur="2s" fill="freeze" />
      </polyline>
    </svg>
  )
}

export function NeuralViz() {
  const layers = [
    [50, 100, 150],
    [40, 80, 120, 160],
    [60, 100, 140],
    [100],
  ]
  const xs = [50, 130, 210, 270]
  return (
    <svg viewBox="0 0 300 200" className="w-full h-full">
      {layers.map((layer, li) =>
        li < layers.length - 1
          ? layer.map((y, ni) =>
              layers[li + 1].map((y2, ni2) => (
                <line
                  key={`${li}-${ni}-${ni2}`}
                  x1={xs[li]}
                  y1={y}
                  x2={xs[li + 1]}
                  y2={y2}
                  stroke="rgba(245,158,11,0.15)"
                  strokeWidth="0.5"
                >
                  <animate attributeName="opacity" values="0.05;0.4;0.05" dur="3s" begin={`${(ni + ni2) * 0.15}s`} repeatCount="indefinite" />
                </line>
              ))
            )
          : null
      )}
      {layers.map((layer, li) =>
        layer.map((y, ni) => (
          <g key={`n-${li}-${ni}`}>
            <circle cx={xs[li]} cy={y} r="6" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="1">
              <animate attributeName="r" values="5;7;5" dur="2s" begin={`${ni * 0.2}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={xs[li]} cy={y} r="2" fill="#fbbf24">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" begin={`${ni * 0.2}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))
      )}
    </svg>
  )
}

export function ChatViz() {
  return (
    <svg viewBox="0 0 300 200" className="w-full h-full">
      <g>
        <rect x="30" y="40" width="120" height="30" rx="14" fill="rgba(168,162,158,0.1)" stroke="rgba(168,162,158,0.3)" strokeWidth="0.8">
          <animate attributeName="opacity" values="0;1;1" dur="1s" fill="freeze" />
        </rect>
        <text x="90" y="60" textAnchor="middle" fill="#a8a29e" fontSize="10" fontFamily="monospace">User query...</text>

        <rect x="150" y="85" width="120" height="30" rx="14" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" strokeWidth="0.8">
          <animate attributeName="opacity" from="0" to="1" dur="1s" begin="1.2s" fill="freeze" />
        </rect>
        <text x="210" y="105" textAnchor="middle" fill="#fbbf24" fontSize="10" fontFamily="monospace">
          <animate attributeName="opacity" from="0" to="1" dur="0.5s" begin="1.5s" fill="freeze" />
          AI response
        </text>

        <rect x="30" y="130" width="100" height="30" rx="14" fill="rgba(168,162,158,0.1)" stroke="rgba(168,162,158,0.3)" strokeWidth="0.8">
          <animate attributeName="opacity" from="0" to="1" dur="1s" begin="2.5s" fill="freeze" />
        </rect>
        <text x="80" y="150" textAnchor="middle" fill="#a8a29e" fontSize="10" fontFamily="monospace">
          <animate attributeName="opacity" from="0" to="1" dur="0.5s" begin="2.8s" fill="freeze" />
          Follow-up...
        </text>
      </g>
      <circle cx="20" cy="55" r="3" fill="#a8a29e" opacity="0.6" />
      <circle cx="280" cy="100" r="3" fill="#f59e0b" />
      <circle cx="20" cy="145" r="3" fill="#a8a29e" opacity="0.6" />
    </svg>
  )
}

export const projectVisuals = [BlockchainViz, StreamViz, ChartViz, NeuralViz, ChatViz]
