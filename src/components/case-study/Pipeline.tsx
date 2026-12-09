import { motion } from 'framer-motion';
import { BookCheck, FileUp, ListChecks, ScanText, Upload } from 'lucide-react';
import { useRevealOnce } from './reveal';

const steps = [
  { label: 'Upload the month', Icon: FileUp },
  { label: 'Read and tie out', Icon: ScanText },
  { label: 'Book what history backs', Icon: BookCheck },
  { label: 'One short review list', Icon: ListChecks },
  { label: 'Import to the books', Icon: Upload },
];

const STEP_GAP = 0.45;
const ease = [0.22, 1, 0.36, 1] as const;

/** Five steps that light up in order. Horizontal from lg up, vertical below. */
export default function Pipeline() {
  const { ref, shown, reduce } = useRevealOnce<HTMLOListElement>('0px 0px -22% 0px');
  const delay = (index: number) => (reduce ? 0 : 0.2 + index * STEP_GAP);
  const duration = reduce ? 0 : 0.45;

  return (
    <ol ref={ref} aria-label="How Statement Agent handles a month" className="relative grid gap-0 lg:grid-cols-5">
      {steps.map(({ label, Icon }, index) => {
        const last = index === steps.length - 1;
        return (
          <li key={label} className="relative flex items-start gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-6 lg:pb-0 lg:text-center">
            {!last && (
              <>
                {/* track + fill: vertical on mobile */}
                <span aria-hidden="true" className="absolute left-7 top-14 h-[calc(100%-3.5rem)] w-px -translate-x-1/2 bg-slate-200 lg:hidden">
                  <motion.span
                    className="absolute inset-0 origin-top bg-slate-950"
                    initial={reduce ? false : { scaleY: 0 }}
                    animate={shown ? { scaleY: 1 } : undefined}
                    transition={{ duration: reduce ? 0 : STEP_GAP, delay: delay(index) + duration * 0.6, ease: 'linear' }}
                  />
                </span>
                {/* track + fill: horizontal on desktop */}
                <span aria-hidden="true" className="absolute left-[calc(50%+2.5rem)] top-7 hidden h-px w-[calc(100%-5rem)] bg-slate-200 lg:block">
                  <motion.span
                    className="absolute inset-0 origin-left bg-slate-950"
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={shown ? { scaleX: 1 } : undefined}
                    transition={{ duration: reduce ? 0 : STEP_GAP, delay: delay(index) + duration * 0.6, ease: 'linear' }}
                  />
                </span>
              </>
            )}
            <motion.span
              aria-hidden="true"
              className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border"
              initial={reduce ? false : { backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#cbd5e1', boxShadow: '0 0 0 0 rgba(56,189,248,0)' }}
              animate={
                shown
                  ? { backgroundColor: '#0b1120', borderColor: '#0b1120', color: '#ffffff', boxShadow: '0 0 0 6px rgba(56,189,248,0.18)' }
                  : undefined
              }
              transition={{ duration, delay: delay(index), ease }}
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </motion.span>
            <motion.span
              className="block pt-1.5 lg:pt-0"
              initial={reduce ? false : { opacity: 0.35 }}
              animate={shown ? { opacity: 1 } : undefined}
              transition={{ duration, delay: delay(index), ease }}
            >
              <span className="block text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="mt-1 block text-lg font-semibold leading-snug tracking-[-0.01em] text-slate-950 lg:mx-auto lg:max-w-[11rem]">
                {label}
              </span>
            </motion.span>
          </li>
        );
      })}
    </ol>
  );
}
