import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import bankNumbersHidden from '@/assets/case-study/check-snap-bank-numbers-hidden.webp';
import unclearHighlighted from '@/assets/case-study/check-snap-unclear-highlighted.webp';
import fixedInTwoTaps from '@/assets/case-study/check-snap-fixed-in-two-taps.webp';
import CheckSnapDemo from './CheckSnapDemo';
import DocumentPile from './DocumentPile';
import Pipeline from './Pipeline';
import { CountUp, formatDollars, formatOneDecimal, formatWhole, useRevealOnce } from './reveal';

const ease = [0.22, 1, 0.36, 1] as const;
const eyebrow = 'text-xs font-semibold uppercase tracking-[0.34em]';
const container = 'mx-auto max-w-7xl px-6 lg:px-10';
const sectionHeading = 'font-display tracking-[-0.045em] leading-[0.98]';
const bigNumber =
  'font-display-serif font-normal leading-[0.9] tracking-[-0.02em] text-[clamp(4.5rem,19vw,7rem)] lg:text-[clamp(4.5rem,8.5vw,7.5rem)]';

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ref, shown, reduce } = useRevealOnce<HTMLDivElement>();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      animate={shown ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

type StatProps = {
  to: number;
  format: (value: number) => string;
  /** Spoken and final display value, e.g. "$189,000". */
  final: string;
  suffix?: string;
  description: string;
  start: boolean;
  reduce: boolean;
  tone: 'dark' | 'light' | 'projected';
};

function Stat({ to, format, final, suffix, description, start, reduce, tone }: StatProps) {
  const numberColor = { dark: 'text-white', light: 'text-slate-950', projected: 'text-slate-700' }[tone];
  const suffixColor = tone === 'dark' ? 'text-white/50' : 'text-slate-400';
  const descriptionColor = tone === 'dark' ? 'text-white/65' : 'text-slate-600';
  const spoken = suffix ? `${final} ${suffix}` : final;

  return (
    <div className="min-w-0">
      <p className={`${bigNumber} ${numberColor}`}>
        <span className="sr-only">{spoken}</span>
        <span aria-hidden="true">
          <CountUp to={to} format={format} start={start} reduce={reduce} />
          {suffix && <span className={`ml-[0.18em] text-[0.4em] tracking-normal ${suffixColor}`}>{suffix}</span>}
        </span>
      </p>
      <p className={`mt-4 max-w-xs text-base leading-7 sm:text-lg sm:leading-8 ${descriptionColor}`}>{description}</p>
    </div>
  );
}

/* ── Part 1 ─────────────────────────────────────────────── */

function WhatWeWalkedInto() {
  return (
    <div className="relative overflow-hidden bg-background text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 12% 18%, rgba(56,189,248,0.10), transparent 34%), radial-gradient(circle at 88% 72%, rgba(37,99,235,0.16), transparent 40%)',
        }}
      />
      <div
        className={`${container} relative grid items-center gap-16 py-28 sm:py-32 lg:min-h-[100svh] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12 lg:py-40`}
      >
        <Reveal>
          <p className={`${eyebrow} text-sky-300/80`}>Case study · Michigan CPA firm</p>
          <h3
            id="case-study-title"
            className={`${sectionHeading} mt-8 text-[clamp(2.4rem,10.5vw,4.75rem)] lg:text-[clamp(3rem,5.2vw,4.75rem)]`}
          >
            <span className="block">300 clients.</span>
            <span className="block text-white/45">Every month.</span>
            <span className="block">Typed in by hand.</span>
          </h3>
          <p className="mt-10 max-w-xl text-lg leading-8 text-white/70 sm:text-xl sm:leading-9">
            When we met this firm, every client’s month arrived as a stack of bank statements, scanned checks and
            handwritten registers. Staff read each line and typed it into their accounting software, usually the same
            payees they had typed the month before.
          </p>
        </Reveal>
        <DocumentPile />
      </div>
    </div>
  );
}

/* ── Part 2 ─────────────────────────────────────────────── */

function WhatItWasCosting() {
  const { ref, shown, reduce } = useRevealOnce<HTMLDivElement>('0px 0px -25% 0px');
  return (
    <div className="bg-background text-white">
      <div className={`${container} pb-28 sm:pb-32 lg:flex lg:min-h-[85svh] lg:flex-col lg:justify-center lg:pb-40`}>
        <div className="border-t border-white/10 pt-20 lg:pt-24">
          <Reveal>
            <h3 className={`${eyebrow} text-sky-300/80`}>What it was costing</h3>
          </Reveal>
          <div ref={ref} className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-3 lg:gap-10">
            <Stat tone="dark" to={1.5} format={formatOneDecimal} final="1.5" suffix="hours" description="per client, every month" start={shown} reduce={reduce} />
            <Stat tone="dark" to={450} format={formatWhole} final="450" suffix="hours" description="of typing a month across 300 clients" start={shown} reduce={reduce} />
            <Stat tone="dark" to={189000} format={formatDollars} final="$189,000" description="a year in staff time" start={shown} reduce={reduce} />
          </div>
          <p className="mt-16 max-w-2xl border-l-2 border-sky-300/40 pl-4 text-sm leading-6 text-white/60 lg:mt-20">
            Our estimate: 1.5 hours per client per month, at about $35 an hour.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Part 3 ─────────────────────────────────────────────── */

function ResultRow({ kind, children, note }: { kind: 'measured' | 'projected'; children: ReactNode; note?: string }) {
  const measured = kind === 'measured';
  return (
    <div
      className={`grid gap-10 rounded-[1.75rem] p-6 sm:p-10 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-8 ${
        measured ? 'border border-slate-200 bg-white' : 'border border-dashed border-slate-300'
      }`}
      style={
        measured
          ? undefined
          : { backgroundImage: 'repeating-linear-gradient(135deg, rgba(148,163,184,0.09) 0 1px, transparent 1px 10px)' }
      }
    >
      <h4>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase leading-none tracking-[0.24em] ${
            measured ? 'bg-slate-950 text-white' : 'border border-dashed border-slate-400 bg-white text-slate-600'
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${measured ? 'bg-emerald-400' : 'border border-slate-500'}`}
          />
          {measured ? 'Measured' : 'Projected'}
        </span>
      </h4>
      <div className="min-w-0">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">{children}</div>
        {note && <p className="mt-10 max-w-2xl text-sm leading-6 text-slate-500">{note}</p>}
      </div>
    </div>
  );
}

function WhatWeBuilt() {
  const measured = useRevealOnce<HTMLDivElement>('0px 0px -25% 0px');
  const projected = useRevealOnce<HTMLDivElement>('0px 0px -25% 0px');
  return (
    <div className="bg-white text-slate-950">
      <div className={`${container} py-28 sm:py-32 lg:py-40`}>
        <Reveal className="max-w-4xl">
          <p className={`${eyebrow} text-sky-600`}>What we built</p>
          <h3 className={`${sectionHeading} mt-8 text-[clamp(2.4rem,9vw,4.75rem)] lg:text-[clamp(3rem,5vw,4.75rem)]`}>
            An AI bookkeeper that learned how this firm works.
          </h3>
          <p className="mt-10 max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9">
            Statement Agent reads every statement, check and register, ties the month to the bank balance to the cent,
            and learns from the firm’s own past books how each payee should be coded. When the AI and the firm’s
            history agree, the line books itself. Everything else lands on one short review list for an accountant,
            with the answer already filled in.
          </p>
        </Reveal>

        <div className="mt-20 lg:mt-28">
          <Pipeline />
        </div>

        <div className="mt-24 space-y-6 lg:mt-36">
          <div ref={measured.ref}>
            <ResultRow kind="measured">
              <Stat tone="light" to={286} format={formatWhole} final="286" suffix="of 321" description="transactions booked automatically on a client the system had never seen" start={measured.shown} reduce={measured.reduce} />
              <Stat tone="light" to={0} format={formatWhole} final="0" description="booked to the wrong type of account" start={measured.shown} reduce={measured.reduce} />
            </ResultRow>
          </div>
          <div ref={projected.ref}>
            <ResultRow
              kind="projected"
              note="Projected at the firm’s target of 15 minutes of review per client. Now in testing at the firm."
            >
              <Stat tone="projected" to={375} format={formatWhole} final="375" suffix="hours" description="back every month" start={projected.shown} reduce={projected.reduce} />
              <Stat tone="projected" to={157000} format={formatDollars} final="$157,000" description="a year returned to the firm" start={projected.shown} reduce={projected.reduce} />
            </ResultRow>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Part 4 ─────────────────────────────────────────────── */

const phones = [
  { src: bankNumbersHidden, caption: 'Bank numbers hidden', alt: 'Check Snap screen showing a photographed check with the bank numbers blacked out' },
  { src: unclearHighlighted, caption: 'Unclear parts flagged', alt: 'Check Snap screen highlighting a hard-to-read payee and a blank memo in amber, with suggested fixes' },
  { src: fixedInTwoTaps, caption: 'Fixed in two taps', alt: 'Check Snap home screen listing the month’s checks after the fix was saved' },
];

function PhoneScreens() {
  const { ref, shown, reduce } = useRevealOnce<HTMLUListElement>();
  return (
    <div>
      {/* Phones fan out and overlap below sm so the middle screen stays readable; a plain row from sm up. */}
      <ul ref={ref} className="flex items-start justify-center sm:mx-auto sm:grid sm:w-full sm:max-w-[36rem] sm:grid-cols-3 sm:gap-6">
        {phones.map((phone, index) => (
          <motion.li
            key={phone.caption}
            className={
              index === 1
                ? 'relative z-10 -mx-[8%] w-[44%] shrink-0 sm:mx-0 sm:w-auto'
                : 'relative mt-10 w-[36%] shrink-0 sm:mt-14 sm:w-auto'
            }
            initial={reduce ? false : { opacity: 0, y: 48 }}
            animate={shown ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.1 + index * 0.18, ease }}
          >
            <figure>
              <img
                src={phone.src}
                alt={phone.alt}
                width={328}
                height={678}
                loading="lazy"
                decoding="async"
                className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
              />
              <figcaption className="sr-only sm:not-sr-only sm:mt-4 sm:block sm:text-center sm:text-sm sm:font-medium sm:leading-snug sm:text-white/60">
                {phone.caption}
              </figcaption>
            </figure>
          </motion.li>
        ))}
      </ul>
      <p aria-hidden="true" className="mt-6 text-center text-xs font-medium leading-5 text-white/60 sm:hidden">
        {phones.map((phone) => phone.caption).join(' · ')}
      </p>
    </div>
  );
}

function OneMoreThing() {
  return (
    <div className="bg-white px-4 pb-24 sm:px-6 lg:pb-32">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-background px-5 py-16 text-white sm:px-10 sm:py-20 lg:rounded-[2.75rem] lg:px-16 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 85% 10%, rgba(56,189,248,0.14), transparent 38%), radial-gradient(circle at 10% 90%, rgba(37,99,235,0.14), transparent 40%)',
          }}
        />
        <div className="relative grid items-center gap-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <Reveal>
            <p className={`${eyebrow} text-sky-300/80`}>And one more thing</p>
            <h3 className={`${sectionHeading} mt-8 text-[clamp(2.2rem,8.5vw,4rem)] lg:text-[clamp(2.75rem,4.2vw,4rem)]`}>
              Then we fixed the paperwork.
            </h3>
            <p className="mt-8 max-w-xl text-lg leading-8 text-white/70">
              The accountants’ real roadblock wasn’t typing. It was badly scanned checks and handwriting nobody could
              read. So we built Check Snap, a phone app for the firm’s clients. They snap a check right after writing
              it, the app hides the bank numbers before any AI reads it, and anything unclear gets fixed in two taps
              instead of three emails two weeks later.
            </p>
          </Reveal>
          <PhoneScreens />
        </div>

        <div className="relative mt-20 lg:mt-28">
          <CheckSnapDemo />
        </div>

        <div className="relative mt-16 flex justify-center border-t border-white/10 pt-14 lg:mt-20 lg:pt-16">
          <a
            href="#contact"
            className="group inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-4 text-base font-semibold text-slate-950 sm:w-auto sm:gap-3 sm:px-10 sm:py-5 sm:uppercase sm:tracking-[0.18em] shadow-[0_20px_60px_-20px_rgba(56,189,248,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            Build Something Like This
            <ArrowUpRight aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * Full-width Statement Agent case study, told in four parts:
 * the problem, what it cost, what we built and what it returns, and Check Snap.
 */
export default function StatementAgentCaseStudy() {
  return (
    <article aria-labelledby="case-study-title" className="relative w-full">
      <WhatWeWalkedInto />
      <WhatItWasCosting />
      <WhatWeBuilt />
      <OneMoreThing />
    </article>
  );
}
