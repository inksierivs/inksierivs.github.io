import React, { useRef, useState } from 'react';
import { Sun, RotateCcw } from 'lucide-react';

export const CatPlayground: React.FC = () => {
  const arenaRef = useRef<HTMLDivElement>(null);
  const [yarnPos, setYarnPos] = useState({ x: 72, y: 54 });
  const [catPos, setCatPos] = useState({ x: 28, y: 58 });
  const [facingRight, setFacingRight] = useState(true);
  const [catches, setCatches] = useState(0);
  const [sunbeamOn, setSunbeamOn] = useState(false);

  const handleArenaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const xPct = Math.max(10, Math.min(90, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(22, Math.min(82, ((e.clientY - rect.top) / rect.height) * 100));

    setSunbeamOn(false);
    setYarnPos({ x: xPct, y: yPct });
    setFacingRight(xPct >= catPos.x);

    // Slight natural pounce delay
    window.setTimeout(() => {
      setCatPos({
        x: Math.max(12, Math.min(88, xPct + (xPct >= catPos.x ? -7 : 7))),
        y: yPct,
      });
      setCatches((c) => c + 1);
    }, 130);
  };

  const toggleSunbeam = () => {
    const next = !sunbeamOn;
    setSunbeamOn(next);
    if (next) {
      setFacingRight(50 >= catPos.x);
      setCatPos({ x: 50, y: 54 });
    }
  };

  const resetArena = () => {
    setSunbeamOn(false);
    setYarnPos({ x: 72, y: 54 });
    setCatPos({ x: 28, y: 58 });
    setFacingRight(true);
    setCatches(0);
  };

  return (
    <div className="playground-card">
      <div className="playground-top">
        <div>
          <div className="section-eyebrow" style={{ marginBottom: 4 }}>
            Interactive Interlude
          </div>
          <h3 className="serif" style={{ margin: 0, fontSize: 28, fontWeight: 400 }}>
            Take a breather — toss the yarn for Kuro
          </h3>
        </div>

        <div className="cat-controls">
          <button
            type="button"
            className={`mini-chip ${sunbeamOn ? 'active' : ''}`}
            onClick={toggleSunbeam}
          >
            <Sun size={13} aria-hidden="true" />
            {sunbeamOn ? 'Sunbeam on' : 'Sunbeam spot'}
          </button>
          <button type="button" className="mini-chip" onClick={resetArena}>
            <RotateCcw size={13} aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <div
        ref={arenaRef}
        className="playground-arena"
        onClick={handleArenaClick}
        role="button"
        tabIndex={0}
        aria-label="Click anywhere inside to toss the yarn ball for Kuro"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const nx = 18 + Math.random() * 64;
            const ny = 28 + Math.random() * 48;
            setSunbeamOn(false);
            setYarnPos({ x: nx, y: ny });
            setFacingRight(nx >= catPos.x);
            window.setTimeout(() => {
              setCatPos({ x: nx + (nx >= catPos.x ? -7 : 7), y: ny });
              setCatches((c) => c + 1);
            }, 130);
          }
        }}
      >
        <div className="arena-grid-dots" />

        {/* Optional warm sunbeam spot */}
        <div
          className="arena-sunbeam"
          style={{ left: '50%', top: '54%', opacity: sunbeamOn ? 1 : 0 }}
        />

        {/* Minimalist golden yarn ball */}
        {!sunbeamOn && (
          <div
            className="arena-yarn"
            style={{ left: `${yarnPos.x}%`, top: `${yarnPos.y}%` }}
          >
            <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <circle cx="14" cy="14" r="10" fill="var(--cat-eye)" />
              <path
                d="M7 11C11 9 17 11 21 15M8 17C12 18 17 16 21 11M11 6C12 11 15 17 17 22"
                stroke="var(--ink)"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.45"
              />
              <path
                d="M22 19C25 21 26 24 23 25"
                stroke="var(--cat-eye)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}

        {/* Chasing tiny minimalist black cat */}
        <div
          className="arena-cat"
          style={{
            left: `${catPos.x}%`,
            top: `${catPos.y}%`,
          }}
        >
          <svg
            viewBox="0 0 72 72"
            fill="none"
            style={{
              transform: facingRight ? 'scaleX(1)' : 'scaleX(-1)',
              transition: 'transform 0.25s ease',
            }}
            aria-hidden="true"
          >
            {/* Tiny shadow */}
            <ellipse cx="36" cy="58" rx="18" ry="3.5" fill="var(--ink)" opacity="0.12" />
            {/* Perky tail */}
            <path
              d="M20 46C12 43 10 34 15 28"
              stroke="var(--cat-body)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Compact round body */}
            <ellipse
              cx="34"
              cy="44"
              rx="15"
              ry="12"
              fill="var(--cat-body)"
              stroke="var(--cat-body-rim)"
              strokeWidth="1.2"
            />
            {/* Cute head */}
            <circle
              cx="45"
              cy="32"
              r="12"
              fill="var(--cat-body)"
              stroke="var(--cat-body-rim)"
              strokeWidth="1.2"
            />
            {/* Ears */}
            <path d="M36 25L35 14L44 21Z" fill="var(--cat-body)" />
            <path d="M47 21L55 14L54 25Z" fill="var(--cat-body)" />
            {/* Eyes (peaceful closed in sunbeam, bright golden when chasing) */}
            {sunbeamOn ? (
              <g stroke="var(--cat-eye)" strokeWidth="1.8" strokeLinecap="round">
                <path d="M41 32C42.5 34 44.5 34 46 32" />
                <path d="M49 32C50.5 34 52.5 34 54 32" />
              </g>
            ) : (
              <g>
                <circle cx="43.5" cy="31.5" r="2.2" fill="var(--cat-eye)" />
                <circle cx="51.5" cy="31.5" r="2.2" fill="var(--cat-eye)" />
                <circle cx="44" cy="31.5" r="0.9" fill="#121212" />
                <circle cx="52" cy="31.5" r="0.9" fill="#121212" />
              </g>
            )}
            {/* Little paws */}
            <ellipse cx="28" cy="54" rx="4" ry="2.6" fill="var(--cat-body)" />
            <ellipse cx="43" cy="54" rx="4" ry="2.6" fill="var(--cat-body)" />
          </svg>
        </div>

        <span className="arena-caption">
          {sunbeamOn
            ? 'kuro is soaking up the sunbeam...'
            : catches === 0
              ? 'click anywhere to roll the yarn'
              : `pounces: ${catches}`}
        </span>
      </div>
    </div>
  );
};
