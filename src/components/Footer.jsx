import { ArrowUp } from 'lucide-react';
import { play } from 'cuelume';
import { profile } from '../data/profile';

export default function Footer({ onNavigate }) {
  return (
    <footer className="relative pt-12 pb-6 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-t border-black/[0.08] pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13.5px] text-[#5c5c59]">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              play('navigate', { direction: 'back', emphasis: 'subtle' });
              onNavigate(0);
            }}
            className="inline-flex items-center gap-1.5 font-mono-label text-[12.5px] text-[#5c5c59] hover:text-[#111111] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] rounded px-1.5 py-1"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Cuelume-inspired oversized pale watermark wordmark */}
      <div
        aria-hidden="true"
        className="mt-10 select-none pointer-events-none text-center font-semibold tracking-[-0.055em] leading-[0.82] text-black/[0.04] text-[15vw] sm:text-[13.5vw] whitespace-nowrap"
      >
        {profile.watermark}
      </div>
    </footer>
  );
}
