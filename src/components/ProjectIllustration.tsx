import React from 'react';
import { ProjectItem } from '../data/portfolio';

interface ProjectIllustrationProps {
  type: ProjectItem['illustration'];
}

export const ProjectIllustration: React.FC<ProjectIllustrationProps> = ({ type }) => {
  switch (type) {
    case 'tala':
      return (
        <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Civic PWA Portal Frame */}
          <rect
            x="24"
            y="18"
            width="272"
            height="164"
            rx="14"
            fill="var(--surface)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <circle cx="44" cy="34" r="3" fill="var(--border-strong)" />
          <circle cx="55" cy="34" r="3" fill="var(--border-strong)" />
          <circle cx="66" cy="34" r="3" fill="var(--cat-eye)" />
          <line x1="24" y1="48" x2="296" y2="48" stroke="var(--border)" strokeWidth="1" />
          {/* Ticket + Blockchain Ledger Blocks */}
          <rect x="42" y="66" width="112" height="44" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="54" y="79" width="52" height="6" rx="3" fill="var(--ink)" />
          <rect x="54" y="92" width="76" height="5" rx="2.5" fill="var(--ink-muted)" opacity="0.5" />
          {/* Connected Verified Shield Node */}
          <line x1="154" y1="88" x2="182" y2="88" stroke="var(--cat-eye)" strokeWidth="1.8" strokeDasharray="3 3" />
          <rect x="182" y="66" width="96" height="44" rx="10" fill="var(--accent-soft)" stroke="var(--cat-eye)" strokeWidth="1.2" />
          <path d="M204 82L211 89L224 76" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="234" y="80" width="32" height="5" rx="2.5" fill="var(--ink)" />
          <rect x="234" y="90" width="24" height="4" rx="2" fill="var(--ink-muted)" />
          {/* Bottom status bar + tiny cat seal */}
          <rect x="42" y="128" width="184" height="34" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
          <circle cx="58" cy="145" r="4" fill="#4caf73" />
          <rect x="70" y="142" width="96" height="6" rx="3" fill="var(--ink-muted)" opacity="0.55" />
          {/* Tiny Kuro AI assistant icon */}
          <path
            d="M254 160V146L251 138L259 143C261.2 142.3 263.8 142.3 266 143L274 138L271 146V160C271 163 267.5 165 262.5 165C257.5 165 254 163 254 160Z"
            fill="var(--cat-body)"
          />
          <circle cx="259.5" cy="151" r="1.5" fill="var(--cat-eye)" />
          <circle cx="265.5" cy="151" r="1.5" fill="var(--cat-eye)" />
        </svg>
      );

    case 'gcscan':
      return (
        <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Exam Answer Sheet Scanner Frame */}
          <rect x="46" y="20" width="128" height="160" rx="12" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          {/* Bubble grid */}
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(0, ${row * 26})`}>
              <rect x="62" y="42" width="18" height="5" rx="2.5" fill="var(--ink-muted)" opacity="0.5" />
              <circle cx="96" cy="44" r="6" fill={row === 0 || row === 2 ? 'var(--cat-body)' : 'none'} stroke="var(--border-strong)" strokeWidth="1.3" />
              <circle cx="116" cy="44" r="6" fill={row === 1 ? 'var(--cat-eye)' : 'none'} stroke="var(--border-strong)" strokeWidth="1.3" />
              <circle cx="136" cy="44" r="6" fill={row === 3 ? 'var(--cat-body)' : 'none'} stroke="var(--border-strong)" strokeWidth="1.3" />
              <circle cx="156" cy="44" r="6" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
            </g>
          ))}
          {/* Golden scan line */}
          <line x1="36" y1="96" x2="184" y2="96" stroke="var(--cat-eye)" strokeWidth="2" />
          {/* Analytics Card */}
          <rect x="194" y="36" width="88" height="128" rx="12" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="210" y="68" fill="var(--ink)" fontFamily="var(--font-serif)" fontSize="28">98%</text>
          <rect x="210" y="78" width="48" height="4" rx="2" fill="var(--ink-muted)" opacity="0.5" />
          {/* Mini bar chart */}
          <rect x="210" y="122" width="10" height="24" rx="3" fill="var(--border-strong)" />
          <rect x="226" y="110" width="10" height="36" rx="3" fill="var(--border-strong)" />
          <rect x="242" y="98" width="10" height="48" rx="3" fill="var(--cat-eye)" />
          <rect x="258" y="106" width="10" height="40" rx="3" fill="var(--cat-body)" />
        </svg>
      );

    case 'gcwya':
      return (
        <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* QR Scanner Frame */}
          <rect x="44" y="24" width="124" height="152" rx="14" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          {/* Scanner corner brackets */}
          <path d="M64 58V46H76" stroke="var(--cat-eye)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M148 58V46H136" stroke="var(--cat-eye)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M64 134V146H76" stroke="var(--cat-eye)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M148 134V146H136" stroke="var(--cat-eye)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Minimalist QR Blocks */}
          <rect x="76" y="58" width="22" height="22" rx="4" fill="var(--cat-body)" />
          <rect x="82" y="64" width="10" height="10" rx="2" fill="var(--surface)" />
          <rect x="114" y="58" width="22" height="22" rx="4" fill="var(--cat-body)" />
          <rect x="120" y="64" width="10" height="10" rx="2" fill="var(--surface)" />
          <rect x="76" y="112" width="22" height="22" rx="4" fill="var(--cat-body)" />
          <rect x="82" y="118" width="10" height="10" rx="2" fill="var(--surface)" />
          <rect x="104" y="88" width="10" height="10" rx="2" fill="var(--cat-eye)" />
          <rect x="118" y="92" width="14" height="14" rx="3" fill="var(--cat-body)" />
          <rect x="106" y="116" width="26" height="14" rx="3" fill="var(--border-strong)" />
          {/* Attendance Verified Card */}
          <rect x="186" y="38" width="96" height="124" rx="14" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <circle cx="234" cy="76" r="20" fill="var(--accent-soft)" stroke="var(--cat-eye)" strokeWidth="1.4" />
          <path d="M225 76L231 82L244 69" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="206" y="112" width="56" height="7" rx="3.5" fill="var(--ink)" />
          <rect x="214" y="126" width="40" height="5" rx="2.5" fill="var(--ink-muted)" opacity="0.55" />
          <rect x="206" y="140" width="56" height="10" rx="5" fill="#4caf73" opacity="0.22" />
        </svg>
      );

    case 'temptrack':
      return (
        <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* IoT Telemetry Card */}
          <rect x="28" y="22" width="264" height="156" rx="14" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          {/* Left Thermometer & Signal Column */}
          <rect x="46" y="42" width="68" height="116" rx="12" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
          {/* Minimalist Thermometer */}
          <rect x="74" y="60" width="12" height="54" rx="6" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <rect x="77" y="80" width="6" height="36" rx="3" fill="var(--cat-eye)" />
          <circle cx="80" cy="122" r="11" fill="var(--cat-body)" stroke="var(--cat-body-rim)" strokeWidth="1.2" />
          <circle cx="80" cy="122" r="5" fill="var(--cat-eye)" />
          {/* IoT wireless arcs */}
          <path d="M94 64C98 67 98 73 94 76" stroke="var(--cat-eye)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M99 60C105 65 105 75 99 80" stroke="var(--cat-eye)" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
          {/* Right Live Readings */}
          <text x="132" y="72" fill="var(--ink)" fontFamily="var(--font-serif)" fontSize="34">27.4°C</text>
          <rect x="226" y="50" width="48" height="20" rx="10" fill="var(--accent-soft)" stroke="var(--cat-eye)" strokeWidth="1" />
          <text x="236" y="64" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10">64%</text>
          <text x="134" y="90" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5" letterSpacing="0.8">
            TEMP &amp; HUMIDITY · LIVE
          </text>
          {/* Minimalist Telemetry Sparkline */}
          <rect x="132" y="106" width="142" height="52" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
          <path
            d="M144 142C158 138 164 126 178 130C192 134 202 118 218 122C232 126 244 114 262 118"
            stroke="var(--cat-eye)"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="262" cy="118" r="3.5" fill="var(--cat-body)" stroke="var(--cat-eye)" strokeWidth="1.6" />
        </svg>
      );

    case 'cookbot':
      return (
        <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Minimalist Recipe Card & Warm Bowl */}
          <circle cx="160" cy="104" r="72" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 5" />
          {/* Steam curls */}
          <path d="M142 52C142 44 148 44 148 36" stroke="var(--cat-eye)" strokeWidth="2" strokeLinecap="round" />
          <path d="M160 48C160 40 166 40 166 32" stroke="var(--cat-eye)" strokeWidth="2" strokeLinecap="round" />
          <path d="M178 52C178 44 184 44 184 36" stroke="var(--cat-eye)" strokeWidth="2" strokeLinecap="round" />
          {/* Cat-ear minimalist pot / bowl */}
          <path d="M108 98C108 134 130 154 160 154C190 154 212 134 212 98H108Z" fill="var(--cat-body)" stroke="var(--cat-body-rim)" strokeWidth="1.4" />
          <path d="M118 98L114 78L134 90Z" fill="var(--cat-body)" />
          <path d="M202 98L206 78L186 90Z" fill="var(--cat-body)" />
          {/* Cute eyes on the bowl */}
          <circle cx="147" cy="120" r="3.4" fill="var(--cat-eye)" />
          <circle cx="173" cy="120" r="3.4" fill="var(--cat-eye)" />
          <path d="M156 127C158.5 129.5 161.5 129.5 164 127" stroke="var(--cat-blush)" strokeWidth="1.8" strokeLinecap="round" />
          {/* Ingredient pills */}
          <rect x="28" y="80" width="56" height="22" rx="11" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.1" />
          <circle cx="42" cy="91" r="3.5" fill="var(--cat-eye)" />
          <rect x="50" y="89" width="24" height="4" rx="2" fill="var(--ink-muted)" />

          <rect x="236" y="106" width="56" height="22" rx="11" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.1" />
          <circle cx="250" cy="117" r="3.5" fill="var(--cat-blush)" />
          <rect x="258" y="115" width="24" height="4" rx="2" fill="var(--ink-muted)" />
        </svg>
      );

    case 'coursetrackr':
      return (
        <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Calm Academic Dashboard */}
          <rect x="30" y="24" width="260" height="152" rx="14" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          {/* Header row */}
          <rect x="48" y="42" width="84" height="8" rx="4" fill="var(--ink)" />
          <rect x="224" y="40" width="48" height="14" rx="7" fill="var(--accent-soft)" stroke="var(--cat-eye)" strokeWidth="1" />
          {/* 3 Course Progress Rows */}
          {[
            { y: 70, w: 152, pct: '1.25', active: true },
            { y: 102, w: 124, pct: '1.50', active: false },
            { y: 134, w: 168, pct: '1.25', active: true },
          ].map((row, idx) => (
            <g key={idx}>
              <rect x="48" y={row.y} width="184" height="20" rx="6" fill="var(--bg-subtle)" />
              <rect
                x="48"
                y={row.y}
                width={row.w}
                height="20"
                rx="6"
                fill={row.active ? 'var(--cat-body)' : 'var(--border-strong)'}
                opacity={row.active ? '0.88' : '0.65'}
              />
              <text
                x="244"
                y={row.y + 14}
                fill="var(--ink)"
                fontFamily="var(--font-mono)"
                fontSize="11"
              >
                {row.pct}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'greenguardian':
      return (
        <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Minimalist Eco Leaf & Circular Orbit */}
          <circle cx="160" cy="100" r="68" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <circle cx="160" cy="100" r="52" stroke="#4caf73" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.65" />
          {/* Stylized Leaf */}
          <path
            d="M126 132C126 88 158 64 196 66C194 106 170 134 126 132Z"
            fill="#4caf73"
            opacity="0.22"
            stroke="#4caf73"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M126 132L174 86" stroke="#4caf73" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M148 110H168" stroke="#4caf73" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M158 100V84" stroke="#4caf73" strokeWidth="1.5" strokeLinecap="round" />
          {/* Tiny sitting black cat watching the sprout */}
          <circle cx="118" cy="138" r="10" fill="var(--cat-body)" />
          <path d="M111 131L110 123L117 128Z" fill="var(--cat-body)" />
          <path d="M119 128L125 123L125 131Z" fill="var(--cat-body)" />
          <circle cx="115" cy="137" r="1.6" fill="var(--cat-eye)" />
          <circle cx="121" cy="137" r="1.6" fill="var(--cat-eye)" />
        </svg>
      );

    case 'inventory':
      return (
        <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Modular Inventory Grid */}
          <rect x="34" y="28" width="114" height="64" rx="12" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <rect x="50" y="46" width="38" height="28" rx="6" fill="var(--cat-body)" />
          <rect x="98" y="50" width="34" height="6" rx="3" fill="var(--ink)" />
          <rect x="98" y="62" width="24" height="5" rx="2.5" fill="var(--ink-muted)" opacity="0.55" />

          <rect x="164" y="28" width="122" height="64" rx="12" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <rect x="180" y="46" width="90" height="28" rx="14" fill="var(--accent-soft)" stroke="var(--cat-eye)" strokeWidth="1.2" />
          <text x="198" y="64" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11">SQL · OK</text>

          <rect x="34" y="106" width="252" height="64" rx="12" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <rect x="52" y="126" width="70" height="24" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="132" y="126" width="70" height="24" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="212" y="126" width="56" height="24" rx="8" fill="var(--cat-body)" />
        </svg>
      );

    case 'chicos':
      return (
        <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* POS Register Terminal Frame */}
          <rect x="22" y="20" width="166" height="160" rx="14" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          {/* Chico's Green Header Bar */}
          <path d="M22 34C22 26.268 28.268 20 36 20H174C181.732 20 188 26.268 188 34V44H22V34Z" fill="#007A12" />
          <rect x="34" y="29" width="44" height="6" rx="3" fill="#ffffff" opacity="0.92" />
          <circle cx="172" cy="32" r="3" fill="#86efac" />
          {/* Menu Tiles Grid */}
          <rect x="34" y="56" width="66" height="36" rx="8" fill="var(--bg-subtle)" stroke="#007A12" strokeWidth="1.1" />
          <rect x="42" y="65" width="38" height="5" rx="2.5" fill="var(--ink)" />
          <rect x="42" y="76" width="24" height="4" rx="2" fill="#007A12" />
          <rect x="108" y="56" width="68" height="36" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="116" y="65" width="42" height="5" rx="2.5" fill="var(--ink)" />
          <rect x="116" y="76" width="26" height="4" rx="2" fill="var(--cat-eye)" />
          <rect x="34" y="100" width="66" height="36" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="42" y="109" width="40" height="5" rx="2.5" fill="var(--ink)" />
          <rect x="42" y="120" width="22" height="4" rx="2" fill="var(--ink-muted)" opacity="0.6" />
          <rect x="108" y="100" width="68" height="36" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="116" y="109" width="36" height="5" rx="2.5" fill="var(--ink)" />
          <rect x="116" y="120" width="28" height="4" rx="2" fill="var(--ink-muted)" opacity="0.6" />
          {/* Charge CTA */}
          <rect x="34" y="146" width="142" height="22" rx="7" fill="#007A12" />
          <text x="72" y="161" fill="#ffffff" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">CHARGE ₱295</text>

          {/* Live Sync Dashed Connector */}
          <line x1="188" y1="86" x2="204" y2="86" stroke="#007A12" strokeWidth="1.8" strokeDasharray="3 3" />

          {/* Kitchen Display (KDS) Ticket Card */}
          <rect x="204" y="28" width="94" height="144" rx="12" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <path d="M204 40C204 33.373 209.373 28 216 28H286C292.627 28 298 33.373 298 40V52H204V40Z" fill="var(--cat-body)" />
          <text x="216" y="44" fill="#ffffff" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">CH-001</text>
          <circle cx="284" cy="40" r="3" fill="var(--cat-eye)" />
          {/* Ticket Lines */}
          <rect x="216" y="64" width="66" height="5" rx="2.5" fill="var(--ink)" />
          <rect x="216" y="75" width="48" height="12" rx="4" fill="#dc2626" opacity="0.18" />
          <rect x="222" y="79" width="36" height="4" rx="2" fill="#dc2626" />
          <rect x="216" y="94" width="56" height="12" rx="4" fill="#007A12" opacity="0.18" />
          <rect x="222" y="98" width="44" height="4" rx="2" fill="#007A12" />
          {/* Tiny Kuro Cat Stamp on KDS */}
          <circle cx="251" cy="144" r="10" fill="var(--cat-body)" />
          <path d="M244 137L243 129L250 134Z" fill="var(--cat-body)" />
          <path d="M252 134L258 129L258 137Z" fill="var(--cat-body)" />
          <circle cx="248" cy="143" r="1.5" fill="var(--cat-eye)" />
          <circle cx="254" cy="143" r="1.5" fill="var(--cat-eye)" />
        </svg>
      );
  }
};
