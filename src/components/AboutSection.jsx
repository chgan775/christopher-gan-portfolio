import { profile } from '../data/profile';

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-center gap-2.5 text-[12.5px] font-mono-label uppercase tracking-[0.12em] text-[#8c8c86]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
          <span>01 / About</span>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <h2 className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#111111]">
              {profile.aboutHeading}
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-5 text-[16.5px] leading-[1.72] text-[#5c5c59]">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Cuelume-inspired typographic metrics strip separated by subtle hairlines */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 border-t border-black/[0.08]">
          {profile.quickFacts.map((fact, idx) => (
            <div
              key={fact.label}
              className={`py-8 sm:py-10 ${
                idx % 2 === 1 ? 'pl-6 sm:pl-8 border-l border-black/[0.08]' : 'pr-6'
              } ${idx >= 2 ? 'border-t lg:border-t-0 border-black/[0.08] lg:pl-8 lg:border-l' : ''}`}
            >
              <div className="text-[38px] sm:text-[48px] font-semibold tracking-[-0.04em] leading-none text-[#111111]">
                {fact.value}
              </div>
              <div className="mt-3 text-[13.5px] font-mono-label text-[#5c5c59]">{fact.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
