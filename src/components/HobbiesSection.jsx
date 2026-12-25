import { Camera, Compass, Gamepad2, Mountain } from 'lucide-react';
import { profile } from '../data/profile';

const HOBBY_ICONS = {
  mountain: Mountain,
  compass: Compass,
  camera: Camera,
  gamepad: Gamepad2
};

export default function HobbiesSection() {
  return (
    <section id="hobbies" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5 text-[12.5px] font-mono-label uppercase tracking-[0.12em] text-[#8c8c86]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
            <span>02 / Hobbies</span>
          </div>
          <h2 className="mt-5 text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#111111]">
            Life outside the editor.
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.65] text-[#5c5c59]">
            The things that keep me curious, grounded, and energized when I step away from code.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {profile.hobbies.map(hobby => {
            const Icon = HOBBY_ICONS[hobby.icon] || Compass;
            return (
              <article
                key={hobby.title}
                className="cuelume-card cuelume-card-interactive group rounded-[20px] p-6 sm:p-7 flex flex-col justify-between min-h-[250px]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-black/[0.08] bg-[#F7F7F5] text-[#111111] group-hover:border-[#10b981]/40 group-hover:text-[#059669] transition-colors">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono-label text-[12px] text-[#8c8c86]">{hobby.index}</span>
                  </div>

                  <h3 className="mt-7 text-[20px] font-semibold tracking-[-0.025em] text-[#111111]">
                    {hobby.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#5c5c59]">
                    {hobby.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/[0.06] flex items-center justify-between text-[12px] font-mono-label text-[#8c8c86]">
                  <span>off-screen</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-black/15 group-hover:bg-[#10b981] transition-colors" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
