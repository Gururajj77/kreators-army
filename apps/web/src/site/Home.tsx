import type { Video } from '@kreators/shared';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { Seo } from '../components/ui';
import { useVideoPlayer } from '../components/video';
import { useVideos } from '../lib/queries';
import { CaseStudies } from './home/CaseStudies';
import { Faq } from './home/Faq';
import { Formats } from './home/Formats';
import { Hero } from './home/Hero';
import { Interaction } from './home/Interaction';
import { NumbersPanel } from './home/NumbersPanel';
import { Pricing } from './home/Pricing';
import { Process } from './home/Process';
import { Testimonials } from './home/Testimonials';
import { WhyUs } from './home/WhyUs';
import { Work } from './home/Work';

// Home (V2-SPEC 5.2). Bands: page (the street), page, page (the numbers panel), alt, dark, page, page, alt, page, page, alt, then the footer.
// (growth3 CORE-09) The order follows the category's usual home: hero and proof, the work, the numbers, the audience band, the process, the
// interaction, case studies, testimonials, formats,
// pricing, the FAQ and the closing band with the trial's speed promise. One video plays at a time on the whole page:
// the deck's front card, else Reel 1, else the newest thread reply (the video token decides; the player takes it by force).

/** True while any <dialog> is open (the player). Only the `open` attribute is watched. */
function useDialogOpen(): boolean {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const check = () => setOpen(document.querySelector('dialog[open]') !== null);
    const watcher = new MutationObserver(check);
    watcher.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'], childList: true });
    return () => watcher.disconnect();
  }, []);
  return open;
}

export function Home() {
  const { data, isPending, isError, refetch } = useVideos();
  const videos = data ?? [];
  const player = useVideoPlayer(videos);
  const viewing = useDialogOpen();
  const { hash } = useLocation();
  const open = (video: Video) => player.open(video);

  // Sections below the work grid move once the videos arrive, so a link to one of them lands after that.
  useEffect(() => {
    if (!isPending && hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, [isPending, hash]);

  return (
    <>
      <Seo description="Vox pop street interview videos for D2C brands: strangers answer your question, cut for Reels and Shorts. From ₹50,000 for 5 videos, after a free trial." />
      <Hero videos={data} failed={isError} onOpen={open} paused={viewing} />
      <Work videos={videos} loading={isPending} failed={isError} onRetry={() => void refetch()} onOpen={open} />
      {/* (hero round, 2026-12-01) The chart cluster right after Work's stat strip, where the category puts its numbers: Work shows the videos and the
          headline figures, and the panel breaks the same library down before the why and the how. */}
      <NumbersPanel videos={videos} loading={isPending} failed={isError} />
      <WhyUs />
      <Process />
      <Interaction videos={isError ? [] : data} onOpen={open} />
      <CaseStudies />
      <Testimonials />
      <Formats />
      <Pricing />
      <Faq />
      {player.dialog}
    </>
  );
}
