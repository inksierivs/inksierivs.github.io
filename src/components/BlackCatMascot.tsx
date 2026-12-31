import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Heart, Fish } from 'lucide-react';
import { CAT_PURR_NOTES } from '../data/portfolio';

interface BlackCatMascotProps {
  theme: 'light' | 'dark';
}

interface FloatingNote {
  id: number;
  text: string;
  x: number;
  y: number;
}

export const BlackCatMascot: React.FC<BlackCatMascotProps> = ({ theme }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const [isNapping, setIsNapping] = useState(false);
  const [earTwitch, setEarTwitch] = useState(false);
  const [purrCount, setPurrCount] = useState(0);
  const [notes, setNotes] = useState<FloatingNote[]>([]);

  const happyTimerRef = useRef<number | null>(null);

  // Smooth eye tracking across the viewport
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!stageRef.current || isNapping) return;
      const rect = stageRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height * 0.44;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const angle = Math.atan2(dy, dx);
      const distance = Math.min(Math.hypot(dx, dy) / 55, 1);

      setPupilOffset({
        x: Math.cos(angle) * 3.1 * distance,
        y: Math.sin(angle) * 2.4 * distance,
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isNapping]);

  // Natural blinking loop
  useEffect(() => {
    let timeoutId: number;
    const scheduleBlink = () => {
      const nextMs = 2800 + Math.random() * 3400;
      timeoutId = window.setTimeout(() => {
        setIsBlinking(true);
        window.setTimeout(() => setIsBlinking(false), 150);
        scheduleBlink();
      }, nextMs);
    };
    scheduleBlink();
    return () => window.clearTimeout(timeoutId);
  }, []);

  // Occasional subtle ear twitch
  useEffect(() => {
    let timeoutId: number;
    const scheduleTwitch = () => {
      const nextMs = 4500 + Math.random() * 5500;
      timeoutId = window.setTimeout(() => {
        setEarTwitch(true);
        window.setTimeout(() => setEarTwitch(false), 450);
        scheduleTwitch();
      }, nextMs);
    };
    scheduleTwitch();
    return () => window.clearTimeout(timeoutId);
  }, []);

  const spawnNote = (customText?: string) => {
    const id = Date.now() + Math.random();
    const text =
      customText ?? CAT_PURR_NOTES[Math.floor(Math.random() * CAT_PURR_NOTES.length)];
    const x = 42 + Math.random() * 18;
    const y = 20 + Math.random() * 14;
    setNotes((prev) => [...prev.slice(-4), { id, text, x, y }]);
    window.setTimeout(() => {
      setNotes((prev) => prev.filter((n) => n.id !== id));
    }, 1250);
  };

  const triggerPet = (customText?: string) => {
    setIsNapping(false);
    setIsHappy(true);
    setEarTwitch(true);
    setPurrCount((c) => c + 1);
    spawnNote(customText);

    window.setTimeout(() => setEarTwitch(false), 450);
    if (happyTimerRef.current) window.clearTimeout(happyTimerRef.current);
    happyTimerRef.current = window.setTimeout(() => {
      setIsHappy(false);
    }, 1500);
  };

  const moodLabel = isNapping
    ? 'sunbeam napping'
    : isHappy
      ? 'purring loudly'
      : theme === 'dark'
        ? 'midnight prowling'
        : 'watching your cursor';

  return (
    <div className="cat-stage-card" ref={stageRef}>
      <div className="cat-stage-header">
        <span className="cat-mood-pill">
          <Sparkles size={12} aria-hidden="true" />
          <span>kuro: {moodLabel}</span>
        </span>
        <span className="cat-purr-count" aria-live="polite">
          {purrCount > 0 ? `${purrCount} ${purrCount === 1 ? 'purr' : 'purrs'}` : 'studio cat'}
        </span>
      </div>

      <div
        className="cat-canvas-wrap"
        role="button"
        tabIndex={0}
        aria-label="Pet Kuro the black cat"
        onClick={() => triggerPet()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerPet();
          }
        }}
      >
        {notes.map((note) => (
          <span
            key={note.id}
            className="floating-note"
            style={{ left: `${note.x}%`, top: `${note.y}%` }}
          >
            {note.text}
          </span>
        ))}

        <svg
          className="cat-svg-main"
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Minimalist ambient moon/stars in midnight mode or soft sun halo in daylight */}
          {theme === 'dark' ? (
            <g opacity="0.75">
              <circle cx="42" cy="42" r="1.6" fill="var(--cat-eye)" />
              <circle cx="178" cy="54" r="1.3" fill="var(--cat-eye)" />
              <path
                d="M174 28C168.5 29.5 166 36.2 169 41.2C171.5 45.4 177.2 46.8 181.5 44.3C175.8 44.8 172.2 40.3 172.7 35C173 32.1 174.4 29.7 174 28Z"
                fill="var(--cat-eye)"
                opacity="0.85"
              />
            </g>
          ) : (
            <circle
              cx="110"
              cy="118"
              r="74"
              fill="var(--accent-soft)"
              opacity="0.48"
            />
          )}

          {/* Minimalist gallery shelf / plinth line */}
          <line
            x1="28"
            y1="196"
            x2="192"
            y2="196"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <ellipse
            cx="110"
            cy="196"
            rx="46"
            ry="4"
            fill="#000000"
            opacity={theme === 'dark' ? '0.52' : '0.09'}
          />

          {/* Gently swaying curled black cat tail */}
          <path
            className={`cat-tail ${isHappy ? 'excited' : ''}`}
            d="M142 187C164 187 181 174 182 156C183 141 172 133 163 137C156 140 156 149 162 152"
            stroke="var(--cat-body)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {theme === 'dark' && (
            <path
              className={`cat-tail ${isHappy ? 'excited' : ''}`}
              d="M142 187C164 187 181 174 182 156C183 141 172 133 163 137C156 140 156 149 162 152"
              stroke="var(--cat-body-rim)"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.55"
            />
          )}

          {/* Seated minimalist teardrop body */}
          <path
            d="M72 194C67 166 74 134 90 122H130C146 134 153 166 148 194H72Z"
            fill="var(--cat-body)"
            stroke="var(--cat-body-rim)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Cute tiny tucked front paws */}
          <path
            d="M90 194C90 186 96 184 101 184C106 184 109 187 109 194"
            fill="var(--cat-body)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M111 194C111 187 114 184 119 184C124 184 130 186 130 194"
            fill="var(--cat-body)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Subtle golden collar + minimalist charm */}
          <path
            d="M89 128C101 134 119 134 131 128"
            stroke="var(--cat-eye)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="110" cy="135" r="4" fill="var(--cat-eye)" />

          {/* Head Group */}
          <g className={isHappy ? 'cat-head-bob' : ''}>
            {/* Left Ear */}
            <g className={`cat-ear-left ${earTwitch ? 'cat-ear-twitch' : ''}`}>
              <path
                d="M72 95L66 54L96 73Z"
                fill="var(--cat-body)"
                stroke="var(--cat-body-rim)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M74 86L71 63L89 75Z" fill="var(--cat-blush)" opacity="0.45" />
            </g>

            {/* Right Ear */}
            <g className="cat-ear-right">
              <path
                d="M148 95L154 54L124 73Z"
                fill="var(--cat-body)"
                stroke="var(--cat-body-rim)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M146 86L149 63L131 75Z" fill="var(--cat-blush)" opacity="0.45" />
            </g>

            {/* Round cute minimalist head */}
            <ellipse
              cx="110"
              cy="98"
              rx="42"
              ry="34"
              fill="var(--cat-body)"
              stroke="var(--cat-body-rim)"
              strokeWidth="1.5"
            />

            {/* Soft cheek blush when petted */}
            <ellipse
              cx="80"
              cy="106"
              rx="5.5"
              ry="3"
              fill="var(--cat-blush)"
              opacity={isHappy ? '0.65' : '0.18'}
              style={{ transition: 'opacity 0.25s ease' }}
            />
            <ellipse
              cx="140"
              cy="106"
              rx="5.5"
              ry="3"
              fill="var(--cat-blush)"
              opacity={isHappy ? '0.65' : '0.18'}
              style={{ transition: 'opacity 0.25s ease' }}
            />

            {/* Eyes: Happy crescents, Napping closed, Blinking, or Tracking Golden Eyes */}
            {isHappy ? (
              <g
                stroke="var(--cat-eye)"
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
                className="cat-eye-glow"
              >
                <path d="M84 98C88 92 95 92 99 98" />
                <path d="M121 98C125 92 132 92 136 98" />
              </g>
            ) : isNapping || isBlinking ? (
              <g
                stroke="var(--cat-eye)"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
                opacity="0.88"
              >
                <path d="M84 97C89 101 94 101 99 97" />
                <path d="M121 97C126 101 131 101 136 97" />
              </g>
            ) : (
              <g className="cat-eye-glow">
                {/* Left Golden Eye */}
                <ellipse cx="92" cy="96" rx="8.2" ry="9" fill="var(--cat-eye)" />
                <ellipse
                  cx={92 + pupilOffset.x}
                  cy={96 + pupilOffset.y}
                  rx="3.6"
                  ry="5.8"
                  fill="#121212"
                />
                <circle
                  cx={90 + pupilOffset.x * 0.6}
                  cy={92.5 + pupilOffset.y * 0.6}
                  r="1.9"
                  fill="#FFFFFF"
                />

                {/* Right Golden Eye */}
                <ellipse cx="128" cy="96" rx="8.2" ry="9" fill="var(--cat-eye)" />
                <ellipse
                  cx={128 + pupilOffset.x}
                  cy={96 + pupilOffset.y}
                  rx="3.6"
                  ry="5.8"
                  fill="#121212"
                />
                <circle
                  cx={126 + pupilOffset.x * 0.6}
                  cy={92.5 + pupilOffset.y * 0.6}
                  r="1.9"
                  fill="#FFFFFF"
                />
              </g>
            )}

            {/* Tiny blush nose & delicate ":3" smile */}
            <path d="M107.5 106L110 108.6L112.5 106Z" fill="var(--cat-nose)" />
            <path
              d="M104 111C106 113.2 108.5 113 110 110.8C111.5 113 114 113.2 116 111"
              stroke="var(--cat-blush)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
            />

            {/* Minimalist fine whiskers */}
            <g
              stroke="var(--ink-muted)"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.55"
            >
              <line x1="65" y1="101" x2="46" y2="98" />
              <line x1="66" y1="106" x2="48" y2="108" />
              <line x1="155" y1="101" x2="174" y2="98" />
              <line x1="154" y1="106" x2="172" y2="108" />
            </g>
          </g>

          {/* Gentle zzz when napping */}
          {isNapping && (
            <g
              fill="var(--ink-muted)"
              fontFamily="var(--font-mono)"
              fontSize="11"
              fontWeight="500"
            >
              <text x="158" y="64" className="zzz-1">
                z
              </text>
              <text x="169" y="52" className="zzz-2">
                z
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="cat-stage-footer">
        <span className="cat-hint">Click Kuro to say hi</span>
        <div className="cat-controls">
          <button
            type="button"
            className="mini-chip"
            onClick={() => triggerPet('cronch! ♥')}
          >
            <Fish size={12} aria-hidden="true" />
            Treat
          </button>
          <button
            type="button"
            className={`mini-chip ${isNapping ? 'active' : ''}`}
            onClick={() => {
              setIsHappy(false);
              setIsNapping((n) => !n);
            }}
          >
            <Heart size={12} aria-hidden="true" />
            {isNapping ? 'Wake' : 'Nap'}
          </button>
        </div>
      </div>
    </div>
  );
};
