import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { SocialIcon } from './SocialIcons';

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5 text-[12.5px] font-mono-label uppercase tracking-[0.12em] text-[#8c8c86]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
            <span>05 / Contact</span>
          </div>
          <h2 className="mt-5 text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#111111]">
            Let&apos;s connect.
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.65] text-[#5c5c59]">
            Whether it&apos;s software projects, collaborations, internships, or trading trail recommendations — feel free to reach out on any platform below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {profile.socials.map(social => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cuelume-tap=""
              data-cuelume-emphasis="subtle"
              className="cuelume-card cuelume-card-interactive group rounded-[20px] p-6 sm:p-7 flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/[0.08] bg-[#F7F7F5] text-[#111111] group-hover:border-[#10b981]/45 group-hover:text-[#059669] transition-colors">
                  <SocialIcon id={social.id} className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#111111]">
                      {social.name}
                    </h3>
                    <span className="font-mono-label text-[12.5px] text-[#8c8c86]">
                      {social.handle}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#5c5c59]">
                    {social.description}
                  </p>
                </div>
              </div>

              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#8c8c86] group-hover:text-[#10b981] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
