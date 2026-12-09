import { useRef, useState } from 'react';
import { Play, Volume2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';

const demoUrl = '/check-snap-demo.mp4';
const caption = 'Live product walkthrough using sample data. All real client records stay strictly private.';

/**
 * Inline demo plus a full-size, sound-on dialog. Kept self-contained so playback
 * state never re-renders the rest of the case study or the project grid.
 */
export default function CheckSnapDemo() {
  const [available, setAvailable] = useState(true);
  const [open, setOpen] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);
  const inlineVideo = useRef<HTMLVideoElement>(null);
  const modalVideo = useRef<HTMLVideoElement>(null);
  const watchButton = useRef<HTMLButtonElement>(null);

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
    <figure className="min-w-0">
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]">
        {available ? (
          <video
            ref={inlineVideo}
            src={demoUrl}
            controls
            playsInline
            preload="metadata"
            aria-label="Statement Agent and Check Snap demo"
            className="absolute inset-0 h-full w-full object-contain"
            onError={() => setAvailable(false)}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-5 text-center text-white/60">
            <Play className="h-8 w-8 opacity-50" strokeWidth={1} aria-hidden="true" />
            <p className="text-sm">Demo video is temporarily unavailable</p>
          </div>
        )}
      </div>
      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <figcaption className="max-w-md text-sm leading-6 text-white/55">{caption}</figcaption>
        <button
          ref={watchButton}
          type="button"
          onClick={watchDemo}
          disabled={!available}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.1] focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:opacity-50 sm:self-auto"
        >
          <Volume2 aria-hidden="true" className="h-4 w-4" /> Watch Demo with Sound
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="featured-project w-[calc(100%-2rem)] max-w-6xl rounded-xl border-border bg-background p-5 text-foreground sm:p-6"
          onOpenAutoFocus={playWithSound}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            watchButton.current?.focus();
          }}
        >
          <DialogTitle className="pr-8 font-display-serif text-2xl tracking-normal">Statement Agent &amp; Check Snap</DialogTitle>
          <video
            ref={modalVideo}
            src={available ? demoUrl : undefined}
            controls
            playsInline
            autoPlay
            onLoadedData={playWithSound}
            aria-label="Full-size Statement Agent and Check Snap demo"
            className="aspect-video max-h-[70svh] w-full rounded-lg bg-secondary object-contain"
          />
          {playbackError && <p role="status" className="text-sm text-muted-foreground">Press play to start the demo with sound.</p>}
          <DialogDescription className="text-xs leading-5 text-muted-foreground">{caption}</DialogDescription>
        </DialogContent>
      </Dialog>
    </figure>
  );
}
