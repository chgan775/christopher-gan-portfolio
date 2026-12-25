import { profile } from '../data/profile';

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-[12.5px] font-mono-label uppercase tracking-[0.12em] text-[#8c8c86]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
              <span>03 / Skills</span>
            </div>
            <h2 className="mt-5 text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#111111]">
              Tools and stack I build with.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.65] text-[#5c5c59]">
              Grouped across languages, frontend frameworks, backend services, and everyday developer tools.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          {profile.skillCategories.map(category => (
            <div key={category.title} className="cuelume-card rounded-[20px] p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-black/[0.06]">
                <div>
                  <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#111111]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#8c8c86]">{category.subtitle}</p>
                </div>
                <span className="font-mono-label text-[12px] text-[#8c8c86]">
                  {String(category.items.length).padStart(2, '0')}
                </span>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2.5">
                {category.items.map(skill => (
                  <li
                    key={skill}
                    className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-[#F7F7F5] px-3.5 py-2 text-[13.5px] font-medium text-[#111111] hover:border-[#10b981]/45 hover:bg-white transition-colors"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]/80" aria-hidden="true" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
