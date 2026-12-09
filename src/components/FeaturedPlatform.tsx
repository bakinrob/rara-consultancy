import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';

const demoUrl = '/statement-agent-demo.mp4';
const caption = 'Live product walkthrough using sample data. All real client records stay strictly private.';

export default function FeaturedPlatform() {
  const [available, setAvailable] = useState(false);
  const [open, setOpen] = useState(false);
  const inlineVideo = useRef<HTMLVideoElement>(null);
  const modalVideo = useRef<HTMLVideoElement>(null);
  const [playbackError, setPlaybackError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(demoUrl, { method: 'HEAD', signal: controller.signal })
      .then((response) => setAvailable(response.ok && Boolean(response.headers.get('content-type')?.startsWith('video/'))))
      .catch(() => {});
    return () => controller.abort();
  }, []);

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
            FEATURED PLATFORM · AI AUTOMATION + MOBILE APP
          </p>
          <h3 className="mt-4 font-display-serif text-4xl leading-[1.05] tracking-normal sm:text-5xl">
            Statement Agent &amp; Check Snap
          </h3>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            A custom AI bookkeeping engine and mobile check-capture app built for a Michigan CPA firm.
          </p>
          <dl className="mt-7 divide-y divide-border border-y border-border">
            <div className="py-5">
              <dt className="text-sm font-bold">Client Mobile App</dt>
              <dd className="mt-2 text-sm leading-6 text-muted-foreground">
                Business owners snap a photo of a handwritten check right from their phone, confirm unclear handwriting in two taps from their own vendor list, and answer month-end questions in a clean feed instead of email threads.
              </dd>
            </div>
            <div className="py-5">
              <dt className="text-sm font-bold">AI Bookkeeping Engine</dt>
              <dd className="mt-2 text-sm leading-6 text-muted-foreground">
                Reads bank statements, check images, and registers against each client's historical books, automatically blacks out bank routing and account numbers before any AI sees the image, and routes anything uncertain to an accountant for review. Zero blind auto-posting.
              </dd>
            </div>
          </dl>
          <p className="mt-5 text-[10px] font-medium uppercase leading-5 tracking-[0.1em] text-muted-foreground">
            CLIENT: MICHIGAN CPA FIRM&nbsp; · &nbsp;STACK: PYTHON, AI VISION, MOBILE PWA
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button onClick={watchDemo} disabled={!available} className="h-auto min-h-11 whitespace-normal px-5 py-3">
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
                <p className="text-sm text-secondary-foreground/70">Demo video coming soon</p>
              </div>
            )}
          </div>
          <figcaption className="mt-3 text-xs leading-5 text-muted-foreground">{caption}</figcaption>
        </figure>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="featured-project w-[calc(100%-2rem)] max-w-6xl rounded-xl border-border bg-background p-5 text-foreground sm:p-6" onOpenAutoFocus={playWithSound}>
          <DialogTitle className="pr-8 font-display-serif text-2xl tracking-normal">Statement Agent &amp; Check Snap</DialogTitle>
          <video ref={modalVideo} src={available ? demoUrl : undefined} controls playsInline autoPlay onLoadedData={playWithSound} aria-label="Full-size Statement Agent and Check Snap demo" className="aspect-video max-h-[70svh] w-full rounded-lg bg-secondary object-contain" />
          {playbackError && <p role="status" className="text-sm text-muted-foreground">Press play to start the demo with sound.</p>}
          <DialogDescription className="text-xs leading-5 text-muted-foreground">{caption}</DialogDescription>
        </DialogContent>
      </Dialog>
    </article>
  );
}