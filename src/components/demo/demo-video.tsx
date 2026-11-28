/**
 * "Watch the 2-minute demo" card: the video thumbnail linking to YouTube (opens in a new tab).
 * A link, not an embed, so the page loads no third-party scripts and the CSP stays strict.
 */
import Image from 'next/image';

export const DEMO_VIDEO_URL = 'https://youtu.be/bm-QA92K8MQ';

export function DemoVideoCard({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={DEMO_VIDEO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-card border border-line bg-surface no-underline shadow-lift hover:border-primary"
    >
      <span className="relative block">
        <Image
          src="/demo/video-thumbnail.jpg"
          alt="MastersPath demo video: a consultant's “guaranteed” promise checked against official pages"
          width={1280}
          height={720}
          sizes="(min-width: 768px) 640px, 100vw"
          className="h-auto w-full"
        />
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-chip bg-chrome text-2xl text-on-chrome shadow-lift group-hover:bg-primary"
        >
          ▶
        </span>
      </span>
      <span className={`block ${compact ? 'p-4' : 'p-5'}`}>
        <span className="block font-semibold text-heading">Watch the 2-minute demo</span>
        <span className="mt-1 block text-sm text-muted">
          A student with a 2.5 CGPA checks a consultant’s promises against the official pages. Opens on YouTube (1:46).
        </span>
      </span>
    </a>
  );
}
