import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { GitHubIcon } from './SocialIcons';

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-[12.5px] font-mono-label uppercase tracking-[0.12em] text-[#8c8c86]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
              <span>04 / Projects</span>
            </div>
            <h2 className="mt-5 text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#111111]">
              Selected work & experiments.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.65] text-[#5c5c59]">
              Hackathon builds, university software systems, and hands-on engineering work.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {profile.projects.map(project => (
            <article
              key={project.title}
              className={`cuelume-card cuelume-card-interactive group rounded-[20px] p-6 sm:p-7 flex flex-col justify-between min-h-[340px] ${
                project.placeholder ? 'opacity-80 border-dashed' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-label text-[11.5px] text-[#5c5c59] rounded-full border border-black/[0.08] bg-[#F7F7F5] px-3 py-1">
                    {project.tag}
                  </span>
                  <span className="font-mono-label text-[12px] text-[#8c8c86]">{project.index}</span>
                </div>

                {/* Minimal monochrome ASCII/grid visual inspired by Cuelume */}
                <div
                  aria-hidden="true"
                  className="mt-6 h-24 rounded-xl border border-black/[0.06] bg-[#F7F7F5] px-4 py-3 font-mono-label text-[11px] leading-[1.35] text-black/25 overflow-hidden select-none flex flex-col justify-center group-hover:text-[#10b981]/50 transition-colors"
                >
                  <div>+ · · · + · · · + · · · + · · · +</div>
                  <div>· : - - : · · · : - - : · · · : ·</div>
                  <div>+ · · · + · · · + · · · + · · · +</div>
                  <div>· · : · · : - - : · · : · · · : ·</div>
                </div>

                <h3 className="mt-6 text-[21px] font-semibold tracking-[-0.025em] text-[#111111]">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#5c5c59]">
                  {project.description}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-black/[0.06]">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map(tech => (
                    <span
                      key={tech}
                      className="font-mono-label text-[11.5px] text-[#5c5c59] rounded-md bg-[#F7F7F5] px-2.5 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cuelume-tap=""
                    data-cuelume-emphasis="subtle"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#111111] hover:text-[#059669] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] rounded"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cuelume-tap=""
                      data-cuelume-emphasis="subtle"
                      className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#5c5c59] hover:text-[#111111] transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
