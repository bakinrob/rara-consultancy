import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, ArrowUpRight, ChevronRight, Clock, FileText, Play, Users, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';

const demoUrl = '/oakland-check-snap-demo.mp4';
const caption = 'Live product walkthrough using sample data. All real client records stay strictly private.';
const pipeline = ['Upload month', 'Read & tie out', 'Book what history backs', 'One review list', 'Import to Accounting CS'];
const labelClass = 'text-[10px] font-semibold uppercase leading-5 tracking-[0.16em] text-muted-foreground sm:text-xs';

export default function FeaturedPlatform() {
  const [available, setAvailable] = useState(true);
  const [open, setOpen] = useState(false);
  const inlineVideo = useRef<HTMLVideoElement>(null);
  const modalVideo = useRef<HTMLVideoElement>(null);
  const watchButton = useRef<HTMLButtonElement>(null);
  const [playbackError, setPlaybackError] = useState(false);
  const storyRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [bookedLines, setBookedLines] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let storyObserver: IntersectionObserver | undefined;
    let resultObserver: IntersectionObserver | undefined;
    const showFinal = () => {
      cancelAnimationFrame(frame);
      setRevealed(true);
      setBookedLines(286);
      storyObserver?.disconnect();
      resultObserver?.disconnect();
    };
    const onPreferenceChange = () => { if (motionPreference.matches) showFinal(); };

    if (motionPreference.matches || !('IntersectionObserver' in window)) {
      showFinal();
    } else {
      storyObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        setRevealed(true);
        storyObserver?.disconnect();
      }, { threshold: 0.1 });
      resultObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        resultObserver?.disconnect();
        let start: number | undefined;
        const tick = (time: number) => {
          start ??= time;
          const progress = Math.min((time - start) / 1200, 1);
          setBookedLines(Math.round(286 * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      }, { threshold: 0.2 });
      if (storyRef.current) storyObserver.observe(storyRef.current);
      if (resultRef.current) resultObserver.observe(resultRef.current);
    }
    motionPreference.addEventListener('change', onPreferenceChange);
    return () => {
      cancelAnimationFrame(frame);
      storyObserver?.disconnect();
      resultObserver?.disconnect();
      motionPreference.removeEventListener('change', onPreferenceChange);
    };
  }, []);

  const columnStyle = (index: number) => ({
    opacity: revealed ? 1 : 0,
    transform: revealed ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 600ms ease-out ${index * 80}ms, transform 600ms ease-out ${index * 80}ms`,
  });

  const watchDemo = () => {
    inlineVideo.current?.pause();
    setPlaybackError(false);
    setOpen(true);
  };

  const playWithSound = () => {
    const video = modalVideo.current;
    if (!video) return;
    video.muted = false;
    video.play().catch(() => setPlaybackError(true));
  };

  return (
    <article className="featured-project mb-10 overflow-hidden rounded-2xl bg-background p-8 text-foreground lg:p-10">
      <div className="grid items-center gap-8 lg:grid-cols-[46fr_54fr] lg:gap-10">
        <div className="min-w-0 order-2 lg:order-1">
          <p className="text-[10px] font-semibold uppercase leading-5 tracking-[0.16em] text-muted-foreground sm:text-xs">
            CASE STUDY · AI AUTOMATION + MOBILE APP
          </p>
          <h3 className="mt-4 font-display-serif text-4xl leading-[1.05] tracking-normal sm:text-5xl">
            Statement Agent &amp; Check Snap
          </h3>
          <p className="mt-4 max-w-[34rem] text-base leading-7 text-muted-foreground">
            A Michigan CPA firm was typing 300 clients' bank statements into its books by hand every month. We built the system that reads them, books the routine lines on its own, and leaves the accountants a short review list.
          </p>
          <p className="mt-5 text-[10px] font-medium uppercase leading-5 tracking-[0.1em] text-muted-foreground">
            CLIENT: MICHIGAN CPA FIRM · STACK: PYTHON, AI VISION, MOBILE PWA · STATUS: IN TESTING AT THE FIRM
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button ref={watchButton} onClick={watchDemo} disabled={!available} className="h-auto min-h-11 whitespace-normal px-5 py-3">
              <Volume2 aria-hidden="true" /> Watch Demo with Sound
            </Button>
            <Button asChild variant="link" className="h-auto whitespace-normal px-0 py-2">
              <a href="#contact">Build Something Like This <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
        <figure className="order-1 min-w-0 lg:order-2">
          <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-secondary text-secondary-foreground">
            {available ? (
              <video ref={inlineVideo} src={demoUrl} controls playsInline preload="metadata" aria-label="Statement Agent and Check Snap demo" className="absolute inset-0 h-full w-full object-contain" onError={() => setAvailable(false)} />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-5 text-center">
                <Play className="h-8 w-8 opacity-50" strokeWidth={1} aria-hidden="true" />
                <p className="text-sm text-secondary-foreground/70">Demo video is temporarily unavailable</p>
              </div>
            )}
          </div>
          <figcaption className="mt-3 text-xs leading-5 text-muted-foreground">{caption}</figcaption>
        </figure>
      </div>
      <div ref={storyRef} className="mt-10 grid gap-8 divide-y divide-border border-t border-border pt-10 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-y-0">
        <div style={columnStyle(0)} className="min-w-0 pb-8 lg:pb-0 lg:pr-8">
          <p className={labelClass}>01 · THE PROBLEM</p>
          <h4 className="mt-3 font-display-serif text-2xl leading-tight">Hours of typing, for every client, every month.</h4>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">Every month, staff opened each client's bank statements, scanned check images and handwritten check registers, then typed hundreds of lines into their accounting software, usually the same payees they had coded many times before.</p>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-foreground">
            {[
              { Icon: Users, text: '300 bookkeeping clients' },
              { Icon: Clock, text: 'About 1.5 hours per client, every month' },
              { Icon: FileText, text: 'Scans, check photos and handwriting' },
              { Icon: AlertTriangle, text: 'One wrong guess quietly breaks the books' },
            ].map(({ Icon, text }) => (
              <li key={text} className="flex items-start gap-3"><Icon aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" /><strong className="font-semibold">{text}</strong></li>
            ))}
          </ul>
        </div>
        <div style={columnStyle(1)} className="min-w-0 py-8 lg:px-8 lg:py-0">
          <p className={labelClass}>02 · WHAT WE BUILT</p>
          <h4 className="mt-3 font-display-serif text-2xl leading-tight">An AI bookkeeper that learns the firm's own habits.</h4>
          <div className="mt-4 space-y-5 text-sm leading-6 text-muted-foreground">
            <div>
              <p className="font-bold text-foreground">Statement Agent, the bookkeeping engine</p>
              <p className="mt-2">Reads statements, checks and registers, ties every month to the bank balance to the cent, and learns from the firm's past books how each payee should be coded. A line books itself only when the AI and the firm's history agree. Everything else goes to one review list, grouped by payee with the account already filled in.</p>
            </div>
            <div>
              <p className="font-bold text-foreground">Check Snap, the client app</p>
              <p className="mt-2">Business owners photograph a check as they write it and answer month-end questions from their phone. Bank numbers are blacked out before any AI reads the image.</p>
            </div>
          </div>
          <ol aria-label="Bookkeeping pipeline" className="mt-5 flex flex-wrap items-center gap-x-1 gap-y-2">
            {pipeline.map((step, index) => (
              <li key={step} className="flex max-w-full items-center gap-1">
                {index > 0 && <ChevronRight aria-hidden="true" className="h-3 w-3 shrink-0 text-muted-foreground" />}
                <span className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-medium text-foreground">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div ref={resultRef} style={columnStyle(2)} className="min-w-0 py-8 lg:py-0 lg:pl-8">
          <p className={labelClass}>03 · THE RESULT</p>
          <h4 className="mt-3 font-display-serif text-2xl leading-tight">Most of the month, done before anyone opens it.</h4>
          <div className="mt-6 font-display-serif text-5xl leading-none text-foreground lg:text-6xl" aria-label="286 of 321 bank lines booked automatically">
            <span aria-hidden="true">{bookedLines} <span className="text-muted-foreground">/ 321</span></span>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">bank lines booked automatically on a client the system had never seen.</p>
          <div className="mt-6 flex items-center gap-3">
            <span className="font-display-serif text-4xl leading-none text-foreground">0</span>
            <p className="text-sm leading-6 text-muted-foreground">booked to the wrong type of account</p>
          </div>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">Every remaining line was reviewed by an accountant before anything reached the books.</p>
          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-[11px] uppercase leading-5 tracking-[0.1em] text-muted-foreground">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />Now in testing at the firm
          </span>
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="featured-project w-[calc(100%-2rem)] max-w-6xl rounded-xl border-border bg-background p-5 text-foreground sm:p-6" onOpenAutoFocus={playWithSound} onCloseAutoFocus={(event) => { event.preventDefault(); watchButton.current?.focus(); }}>
          <DialogTitle className="pr-8 font-display-serif text-2xl tracking-normal">Statement Agent &amp; Check Snap</DialogTitle>
          <video ref={modalVideo} src={available ? demoUrl : undefined} controls playsInline autoPlay onLoadedData={playWithSound} aria-label="Full-size Statement Agent and Check Snap demo" className="aspect-video max-h-[70svh] w-full rounded-lg bg-secondary object-contain" />
          {playbackError && <p role="status" className="text-sm text-muted-foreground">Press play to start the demo with sound.</p>}
          <DialogDescription className="text-xs leading-5 text-muted-foreground">{caption}</DialogDescription>
        </DialogContent>
      </Dialog>
    </article>
  );
}
