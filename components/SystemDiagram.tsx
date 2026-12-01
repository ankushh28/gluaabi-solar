export default function SystemDiagram() {
  return (
    <div className="diagram reveal" aria-hidden="true">
      <svg viewBox="0 0 460 300" fill="none">
        <style>{`
          .flow { stroke: #f5a524; stroke-width: 2.5; stroke-dasharray: 6 7; animation: f 1.2s linear infinite; }
          @keyframes f { to { stroke-dashoffset: -26; } }
          @media (prefers-reduced-motion: reduce) { .flow { animation: none; } }
          .lbl { fill: #cfd7d8; font: 600 13px var(--font-mukta), sans-serif; }
          .nb { fill: #1d2a2e; stroke: #f5a524; stroke-width: 2; }
          .nt { fill: #f5a524; font: 800 13px var(--font-mukta), sans-serif; text-anchor: middle; }
        `}</style>
        <circle cx="52" cy="52" r="22" fill="#f5a524" />
        <g stroke="#f5a524" strokeWidth="3" strokeLinecap="round" opacity=".6">
          <path d="M52 16v-6M52 94v-6M16 52h-6M94 52h-6M26 26l-4-4M78 78l4 4M78 26l4-4M26 78l-4 4" />
        </g>
        <path d="M150 142h170v118H150z" fill="#f4efe6" />
        <path d="M138 146l97-78 97 78" fill="#c9566a" />
        <rect x="216" y="200" width="38" height="60" rx="3" fill="#c9566a" opacity=".85" />
        <rect x="270" y="168" width="32" height="28" rx="3" fill="#9fb4c8" />
        <g transform="translate(150 132) rotate(-38.8)">
          {[4, 31, 58, 85].map(x => (
            <rect key={x} x={x} y="-17" width="24" height="15" rx="2" fill="#2e4a6b" stroke="#8fb0d6" />
          ))}
        </g>
        <rect x="166" y="176" width="34" height="46" rx="4" fill="#1d2a2e" />
        <rect x="172" y="184" width="22" height="8" rx="2" fill="#4ade80" />
        <rect x="350" y="188" width="42" height="54" rx="5" fill="#f4efe6" />
        <circle cx="371" cy="208" r="10" fill="#1d2a2e" />
        <path d="M366 228h10" stroke="#1d2a2e" strokeWidth="3" strokeLinecap="round" />
        <g stroke="#cfd7d8" strokeWidth="2.2" strokeLinejoin="round">
          <path d="M420 260l14-120 14 120M424 226h20M427 196h14M430 166h8M410 156h48M414 180h40" />
        </g>
        <path className="flow" d="M80 74 L150 110" />
        <path className="flow" d="M183 150 V176" />
        <path className="flow" d="M200 210 H232 M302 230 H350" />
        <path className="flow" d="M392 214 H420" />
        <circle className="nb" cx="196" cy="84" r="12" /><text className="nt" x="196" y="89">1</text>
        <circle className="nb" cx="150" cy="200" r="12" /><text className="nt" x="150" y="205">2</text>
        <circle className="nb" cx="371" cy="172" r="12" /><text className="nt" x="371" y="177">3</text>
        <circle className="nb" cx="434" cy="124" r="12" /><text className="nt" x="434" y="129">4</text>
        <text className="lbl" x="200" y="286">Your home</text>
        <text className="lbl" x="340" y="262">Net meter</text>
        <text className="lbl" x="400" y="282">JVVNL</text>
      </svg>
    </div>
  );
}
