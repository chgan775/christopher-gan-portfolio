import { Component, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import ShapeWaves from './ShapeWaves';
import DitherVeil from './DitherVeil';
import { SocialIcon } from './SocialIcons';

class VisualErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function HeroSection({ onNavigate, wavesPaused }) {
  const [wavesFallback, setWavesFallback] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#F7F7F5] pt-24 pb-20 lg:pt-28 lg:pb-24"
    >
      {/* Hero-only dotted ShapeWaves background (no </> cutout) */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        {!wavesFallback ? (
          <VisualErrorBoundary fallback={<div className="w-full h-full hero-dots-fallback" />}>
            <ShapeWaves
              text=""
              shapes="circles"
              cellSize={10}
              dotSize={0.72}
              color="#b4b4ae"
              hoverColor="#10b981"
              backgroundColor="#f7f7f5"
              speed={0.9}
              scale={1.05}
              contrast={1}
              brightness={0.42}
              flow={0}
              direction={0}
              fade={0.28}
              interactive={true}
              splashRadius={44}
              splashStrength={0.42}
              glow={0}
              intro={true}
              introDuration={1.6}
              paused={wavesPaused}
              onError={() => setWavesFallback(true)}
            />
          </VisualErrorBoundary>
        ) : (
          <div className="w-full h-full hero-dots-fallback opacity-75" />
        )}

        {/* Cuelume-inspired soft paper halo behind text + seamless bottom dissolve into lower bands */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 58% 62% at 28% 50%, rgba(247,247,245,0.92) 0%, rgba(247,247,245,0.68) 48%, rgba(247,247,245,0.0) 82%)'
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#F7F7F5]" />
      </div>

      {/* Foreground split content: Left Name/Bio | Right DitherVeil Portrait */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: Name, role, intro bio, actions */}
          <div className="lg:col-span-7 animate-hero-rise">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/85 backdrop-blur-sm px-3.5 py-1.5 text-[12.5px] font-medium text-[#5c5c59] shadow-[0_1px_2px_rgba(17,17,17,0.04)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
              <span className="font-mono-label tracking-tight">
                {profile.role} · {profile.university}
              </span>
            </div>

            <h1 className="mt-6 text-[42px] sm:text-[56px] lg:text-[64px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#111111]">
              {profile.name}
            </h1>

            <p className="mt-6 max-w-xl text-[17px] sm:text-[18.5px] leading-[1.65] text-[#5c5c59]">
              {profile.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                onClick={e => {
                  e.preventDefault();
                  onNavigate('#projects');
                }}
                data-cuelume-tap=""
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-[14.5px] font-medium text-white shadow-[0_8px_20px_-10px_rgba(17,17,17,0.5)] hover:bg-[#262624] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F7F5]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                onClick={e => {
                  e.preventDefault();
                  onNavigate('#contact');
                }}
                data-cuelume-tap=""
                data-cuelume-emphasis="subtle"
                className="inline-flex items-center gap-2 rounded-full border border-black/[0.12] bg-white/90 px-6 py-3.5 text-[14.5px] font-medium text-[#111111] hover:border-[#10b981]/60 hover:bg-white active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F7F5]"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4 text-[#5c5c59]" />
              </a>
            </div>

            {/* Compact social strip */}
            <div className="mt-10 flex items-center gap-2.5">
              {profile.socials.map(social => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  data-cuelume-tap=""
                  data-cuelume-emphasis="subtle"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.08] bg-white/85 text-[#5c5c59] hover:text-[#111111] hover:border-[#10b981]/50 hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
                >
                  <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Right column: Frameless interactive DitherVeil person cutout */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-hero-rise-delay">
            <div className="relative w-full max-w-[380px] sm:max-w-[430px] lg:max-w-[460px]">
              <div
                data-cuelume-tap=""
                data-cuelume-theme="bubble"
                data-cuelume-emphasis="subtle"
                className="relative aspect-[832/1080] w-full cursor-pointer"
                style={{
                  maskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)'
                }}
              >
                <VisualErrorBoundary
                  fallback={
                    <img
                      src={profile.portraitSrc}
                      alt={profile.name}
                      className="h-full w-full object-contain"
                    />
                  }
                >
                  <DitherVeil
                    src={profile.portraitSrc}
                    fit="contain"
                    pattern="floyd"
                    pixelSize={2}
                    inkColor="#000000"
                    paperColor="#ffffff"
                    revealRadius={200}
                    softness={0.6}
                    linger={1}
                    rimColor="#10b981"
                    rim={0.14}
                    levels={4}
                    clickBurst={true}
                    wander={false}
                    transparent={true}
                  />
                </VisualErrorBoundary>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
