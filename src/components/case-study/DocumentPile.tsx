import { motion } from 'framer-motion';
import { useRevealOnce } from './reveal';

/* Deterministic pseudo-random numbers so the "handwriting" is identical on every render. */
function seeded(seed: number) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** A run of loops and humps that reads as cursive from a distance. Not real words. */
function scribble(x: number, y: number, width: number, seed: number, height = 7) {
  const rand = seeded(seed);
  let d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
  let cursor = x;
  while (cursor < x + width) {
    const step = 4 + rand() * 5;
    const rise = height * (0.45 + rand() * 0.75);
    const drift = (rand() - 0.5) * 1.4;
    if (rand() < 0.35) {
      // tall looped letter
      d += ` c${(step * 0.9).toFixed(1)} ${(-rise * 1.5).toFixed(1)} ${(-step * 0.4).toFixed(1)} ${(-rise * 1.5).toFixed(1)} ${(step * 0.45).toFixed(1)} ${drift.toFixed(1)}`;
      cursor += step * 0.45;
    } else {
      d += ` c${(step * 0.15).toFixed(1)} ${(-rise * 0.6).toFixed(1)} ${(step * 0.6).toFixed(1)} ${(-rise * 0.6).toFixed(1)} ${(step * 0.75).toFixed(1)} ${drift.toFixed(1)}`;
      cursor += step * 0.75;
    }
    if (rand() < 0.14 && cursor < x + width - 12) {
      cursor += 5 + rand() * 4; // word gap
      d += ` M${cursor.toFixed(1)} ${(y + (rand() - 0.5) * 1.5).toFixed(1)}`;
    }
  }
  return d;
}

const statementRows = [62, 88, 48, 74, 96, 55, 80, 66, 42, 90, 58, 76, 70];

function BankStatement({ seed, marked }: { seed: number; marked?: boolean }) {
  const rand = seeded(seed);
  return (
    <svg viewBox="0 0 300 390" className="block h-auto w-full" role="presentation">
      <rect width="300" height="390" fill="#ffffff" />
      <circle cx="34" cy="36" r="12" fill="#1e3a8a" opacity="0.85" />
      <rect x="54" y="28" width="78" height="7" rx="2" fill="#334155" />
      <rect x="54" y="40" width="52" height="5" rx="2" fill="#cbd5e1" />
      <text x="276" y="38" textAnchor="end" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="700" letterSpacing="1.6" fill="#0f172a">
        STATEMENT
      </text>
      <rect x="196" y="46" width="80" height="5" rx="2" fill="#cbd5e1" />
      <rect x="22" y="70" width="256" height="44" rx="4" fill="#f1f5f9" />
      {[0, 1, 2].map((col) => (
        <g key={col}>
          <rect x={34 + col * 84} y="80" width="44" height="4" rx="2" fill="#94a3b8" />
          <rect x={34 + col * 84} y="92" width="58" height="8" rx="2" fill="#475569" />
        </g>
      ))}
      <rect x="22" y="130" width="256" height="1" fill="#cbd5e1" />
      {statementRows.map((width, row) => {
        const y = 144 + row * 18;
        const amount = 26 + Math.round(rand() * 18);
        return (
          <g key={row}>
            {marked && row === 4 && <rect x="18" y={y - 6} width="264" height="14" rx="2" fill="#fde68a" opacity="0.8" />}
            <rect x="22" y={y - 2} width="26" height="5" rx="2" fill="#94a3b8" />
            <rect x="58" y={y - 2} width={width * 1.3} height="5" rx="2" fill="#cbd5e1" />
            <rect x={278 - amount} y={y - 2} width={amount} height="5" rx="2" fill="#64748b" />
            {marked && row % 3 === 1 && (
              <path d={`M${284 - amount - 16} ${y} l3 3 l6 -7`} fill="none" stroke="#b91c1c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function RegisterPage() {
  const lines = Array.from({ length: 13 }, (_, i) => 70 + i * 22);
  return (
    <svg viewBox="0 0 280 360" className="block h-auto w-full" role="presentation">
      <rect width="280" height="360" fill="#fbf8ef" />
      <text x="20" y="34" fontFamily="Manrope, sans-serif" fontSize="9" fontWeight="700" letterSpacing="1.4" fill="#64748b">
        CHECK REGISTER
      </text>
      {['NO.', 'DATE', 'DESCRIPTION', 'AMOUNT'].map((label, i) => (
        <text key={label} x={[20, 52, 98, 214][i]} y="58" fontFamily="Manrope, sans-serif" fontSize="7" fontWeight="700" letterSpacing="0.8" fill="#94a3b8">
          {label}
        </text>
      ))}
      {lines.map((y) => (
        <rect key={y} x="12" y={y} width="256" height="0.8" fill="#93c5fd" opacity="0.8" />
      ))}
      {[46, 92, 206].map((x) => (
        <rect key={x} x={x} y="46" width="0.8" height="300" fill="#fca5a5" opacity="0.9" />
      ))}
      {lines.slice(0, 11).map((y, i) => (
        <g key={y} fill="none" stroke="#1e3a8a" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" opacity={0.78 + (i % 3) * 0.07}>
          <path d={scribble(20, y - 4, 16, 11 + i, 5)} />
          <path d={scribble(54, y - 4, 26, 41 + i, 5)} />
          <path d={scribble(100, y - 4, 50 + ((i * 37) % 48), 71 + i, 6)} />
          <path d={scribble(216, y - 4, 36, 101 + i, 6)} />
        </g>
      ))}
      {/* a crossed-out entry and a circled amount */}
      <path d="M96 128 L198 120" stroke="#1e3a8a" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      <ellipse cx="234" cy="196" rx="26" ry="11" fill="none" stroke="#b91c1c" strokeWidth="1.3" opacity="0.7" transform="rotate(-6 234 196)" />
      <path d={scribble(150, 336, 60, 999, 6)} fill="none" stroke="#1e3a8a" strokeWidth="1.1" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

function ScannedCheck() {
  return (
    <svg viewBox="0 0 340 152" className="block h-auto w-full" role="presentation">
      <defs>
        <linearGradient id="case-study-scan-shade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#6b7280" stopOpacity="0.45" />
          <stop offset="0.08" stopColor="#6b7280" stopOpacity="0" />
          <stop offset="0.9" stopColor="#6b7280" stopOpacity="0" />
          <stop offset="1" stopColor="#6b7280" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect width="340" height="152" fill="#e9e4d4" />
      <rect x="8" y="8" width="324" height="136" fill="none" stroke="#a8a29e" strokeWidth="0.8" />
      <rect x="18" y="18" width="70" height="6" rx="2" fill="#57534e" opacity="0.7" />
      <rect x="18" y="28" width="48" height="4" rx="2" fill="#a8a29e" />
      <text x="230" y="40" fontFamily="Manrope, sans-serif" fontSize="7" fontWeight="700" fill="#57534e">DATE</text>
      <rect x="252" y="40" width="64" height="0.8" fill="#57534e" />
      <path d={scribble(258, 37, 44, 7, 6)} fill="none" stroke="#111827" strokeWidth="1.2" strokeLinecap="round" />
      <text x="18" y="64" fontFamily="Manrope, sans-serif" fontSize="6.5" fontWeight="700" fill="#57534e">PAY TO THE ORDER OF</text>
      <rect x="92" y="65" width="160" height="0.8" fill="#57534e" />
      <path d={scribble(98, 61, 110, 23, 9)} fill="none" stroke="#111827" strokeWidth="1.3" strokeLinecap="round" />
      <rect x="262" y="50" width="56" height="18" fill="none" stroke="#57534e" strokeWidth="0.8" />
      <path d={scribble(270, 64, 38, 31, 8)} fill="none" stroke="#111827" strokeWidth="1.3" strokeLinecap="round" />
      <rect x="18" y="88" width="236" height="0.8" fill="#57534e" />
      <path d={scribble(22, 84, 150, 57, 7)} fill="none" stroke="#111827" strokeWidth="1.2" strokeLinecap="round" />
      <text x="262" y="90" fontFamily="Manrope, sans-serif" fontSize="6.5" fontWeight="700" fill="#57534e">DOLLARS</text>
      <text x="18" y="114" fontFamily="Manrope, sans-serif" fontSize="6.5" fontWeight="700" fill="#57534e">MEMO</text>
      <rect x="40" y="115" width="100" height="0.8" fill="#57534e" />
      <rect x="196" y="115" width="124" height="0.8" fill="#57534e" />
      <path d={scribble(204, 112, 90, 83, 12)} fill="none" stroke="#111827" strokeWidth="1.2" strokeLinecap="round" />
      {/* bank number line, rendered as unreadable blocks */}
      {Array.from({ length: 22 }, (_, i) => (
        <rect key={i} x={30 + i * 9 + (i > 9 ? 10 : 0)} y="128" width="5" height="8" fill="#292524" opacity={0.55} />
      ))}
      <rect width="340" height="152" fill="url(#case-study-scan-shade)" />
      <rect x="0" y="96" width="340" height="2" fill="#78716c" opacity="0.12" />
    </svg>
  );
}

function StickyNote() {
  return (
    <svg viewBox="0 0 120 110" className="block h-auto w-full" role="presentation">
      <rect width="120" height="110" fill="#fde68a" />
      <rect width="120" height="14" fill="#fcd34d" />
      <path d={scribble(14, 44, 80, 301, 8)} fill="none" stroke="#7c2d12" strokeWidth="1.4" strokeLinecap="round" />
      <path d={scribble(14, 66, 64, 302, 8)} fill="none" stroke="#7c2d12" strokeWidth="1.4" strokeLinecap="round" />
      <text x="84" y="92" fontFamily="'Instrument Serif', Georgia, serif" fontSize="26" fill="#7c2d12">?</text>
    </svg>
  );
}

type Sheet = {
  key: string;
  node: JSX.Element;
  className: string;
  rotate: number;
  skew?: number;
};

const sheets: Sheet[] = [
  { key: 'statement-back', node: <BankStatement seed={3} />, className: 'left-[2%] top-[4%] w-[56%]', rotate: -10 },
  { key: 'statement-front', node: <BankStatement seed={9} marked />, className: 'left-[36%] top-[1%] w-[56%]', rotate: 6 },
  { key: 'register', node: <RegisterPage />, className: 'left-[10%] top-[27%] w-[48%]', rotate: -3 },
  { key: 'check', node: <ScannedCheck />, className: 'left-[28%] top-[63%] w-[70%]', rotate: -8, skew: -4 },
  { key: 'note', node: <StickyNote />, className: 'left-[70%] top-[40%] w-[22%]', rotate: 9 },
];

/** Decorative: a pile of paperwork that builds up sheet by sheet when it scrolls into view. */
export default function DocumentPile() {
  const { ref, shown, reduce } = useRevealOnce<HTMLDivElement>('0px 0px -10% 0px');

  return (
    <div ref={ref} aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[30rem] select-none">
      {sheets.map((sheet, index) => (
        <motion.div
          key={sheet.key}
          className={`absolute overflow-hidden rounded-[3px] shadow-[0_24px_50px_-18px_rgba(0,0,0,0.7),0_2px_6px_rgba(0,0,0,0.25)] ${sheet.className}`}
          initial={reduce ? false : { opacity: 0, y: -70, rotate: sheet.rotate - 12, skewX: sheet.skew ?? 0, scale: 1.06 }}
          animate={
            shown
              ? { opacity: 1, y: 0, rotate: sheet.rotate, skewX: sheet.skew ?? 0, scale: 1 }
              : undefined
          }
          transition={{ duration: 0.75, delay: 0.15 + index * 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          {sheet.node}
        </motion.div>
      ))}
    </div>
  );
}
