import { useEffect, useState } from 'react';
import { Menu, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { profile } from '../data/profile';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Hobbies', href: '#hobbies' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar({
  onNavigate,
  wavesPaused,
  onToggleWaves,
  soundEnabled,
  onToggleSound
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map(link => document.querySelector(link.href)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveId(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (event, href) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      <div
        className={`mx-auto transition-all duration-300 ease-out ${
          scrolled ? 'max-w-3xl px-4 pt-4' : 'max-w-6xl px-6 pt-5'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto flex items-center justify-between transition-all duration-300 ease-out ${
            scrolled
              ? 'rounded-full bg-white/90 backdrop-blur-md border border-black/[0.08] shadow-[0_8px_30px_-12px_rgba(17,17,17,0.16)] px-5 py-2.5'
              : 'rounded-2xl bg-transparent px-1 py-1.5'
          }`}
        >
          <a
            href="#top"
            onClick={e => handleLinkClick(e, 0)}
            data-cuelume-navigate=""
            data-cuelume-emphasis="subtle"
            className="inline-flex shrink-0 whitespace-nowrap items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] rounded-full px-1.5 py-1"
          >
            <span className="h-2 w-2 rounded-full bg-[#10b981]" aria-hidden="true" />
            <span>{profile.shortName}</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => {
              const isActive = activeId === link.href && scrolled;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={e => handleLinkClick(e, link.href)}
                  data-cuelume-navigate=""
                  data-cuelume-emphasis="subtle"
                  className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] ${
                    isActive
                      ? 'bg-[#111111] text-white'
                      : 'text-[#5c5c59] hover:text-[#111111] hover:bg-black/[0.04]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              title={soundEnabled ? 'Mute interaction sounds' : 'Enable interaction sounds'}
              aria-label={soundEnabled ? 'Mute interaction sounds' : 'Enable interaction sounds'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white/80 text-[#5c5c59] hover:text-[#111111] hover:border-black/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={onToggleWaves}
              aria-pressed={wavesPaused}
              data-cuelume-toggle=""
              data-cuelume-emphasis="subtle"
              title={wavesPaused ? 'Resume hero waves' : 'Pause hero waves'}
              aria-label={wavesPaused ? 'Resume hero wave motion' : 'Pause hero wave motion'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white/80 text-[#5c5c59] hover:text-[#111111] hover:border-black/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
            >
              {wavesPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(prev => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              {...(mobileOpen ? { 'data-cuelume-close': '' } : { 'data-cuelume-open': '' })}
              data-cuelume-emphasis="subtle"
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white/85 text-[#111111] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div className="pointer-events-auto md:hidden mt-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-black/[0.08] shadow-[0_16px_40px_-16px_rgba(17,17,17,0.18)] p-2">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={e => handleLinkClick(e, link.href)}
                data-cuelume-navigate=""
                data-cuelume-emphasis="subtle"
                className="block rounded-xl px-4 py-3 text-[15px] font-medium text-[#111111] hover:bg-[#F7F7F5] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
