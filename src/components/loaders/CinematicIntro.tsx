"use client";

import { useEffect, useRef, useState } from "react";
import { introSignal } from "@/components/kit/introSignal";

type IntroStep = {
  id: string;
  badge: string;
  title: string;
  video: string;
  fallback: string;
  duration: number; // ms
};

const INTRO_STEPS: IntroStep[] = [
  {
    id: "oil",
    badge: "01 / Oil Application",
    title: "Golden massage oil poured slowly into warm palms",
    video: "https://videos.pexels.com/video-files/39618457/16887718_1280_720_25fps.mp4",
    fallback: "https://img.b2bpic.net/free-photo/glass-bottle-with-care-oil-stylish-cosmetic-product_169016-69415.jpg",
    duration: 2200,
  },
  {
    id: "rubbing",
    badge: "02 / Rubbing Palms",
    title: "Hands rubbing together to warm the aromatherapy oil",
    video: "https://videos.pexels.com/video-files/39618457/16887718_1280_720_25fps.mp4",
    fallback: "https://img.b2bpic.net/free-photo/close-up-masseuse-salon_23-2148531242.jpg",
    duration: 2200,
  },
  {
    id: "massage",
    badge: "03 / Back Massage",
    title: "Slow, smooth strokes gliding over a towel draped back",
    video: "https://videos.pexels.com/video-files/39618457/16887718_1280_720_25fps.mp4",
    fallback: "https://img.b2bpic.net/free-photo/high-angle-man-relaxing-spa_23-2150911778.jpg",
    duration: 2200,
  },
  {
    id: "reveal",
    badge: "04 / Sanctuary Reveal",
    title: "Therapist hands fill the frame, wiping the screen clean to reveal your sanctuary",
    video: "https://videos.pexels.com/video-files/39618457/16887718_1280_720_25fps.mp4",
    fallback: "photo://therapist hands filling camera frame close up warm candlelight",
    duration: 1800,
  },
];

const SESSION_KEY = "blisstherapy_intro_seen";

export default function CinematicIntro() {
  const [playing, setPlaying] = useState(() => {
    if (typeof window === "undefined") return false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem(SESSION_KEY) === "true";
    return !reduced && !seen && !introSignal.isRevealed();
  });

  const [currentStep, setCurrentStep] = useState(0);
  const [stepProgress, setStepProgress] = useState(0);
  const [lifted, setLifted] = useState(false);
  const [gone, setGone] = useState(false);
  const [brandVisible, setBrandVisible] = useState(false);

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Skip handler
  const handleSkip = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // ignore storage errors
    }
    setLifted(true);
    introSignal.reveal();
    setTimeout(() => {
      setGone(true);
      setPlaying(false);
    }, 700);
  };

  useEffect(() => {
    if (!playing) {
      if (!introSignal.isRevealed()) {
        introSignal.reveal();
      }
      return;
    }

    introSignal.claim();

    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // ignore
    }

    // Step timeline runner
    let animationFrameId: number;
    let startTime: number | null = null;
    let stepIndex = 0;
    let stepStartTime = performance.now();

    // Trigger initial video playback
    videoRefs.current[0]?.play().catch(() => {});

    // Brand text fade in after 1s
    const brandTimer = setTimeout(() => {
      setBrandVisible(true);
    }, 1000);

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const stepDuration = INTRO_STEPS[stepIndex].duration;
      const elapsedInStep = now - stepStartTime;
      const progress = Math.min(1, elapsedInStep / stepDuration);
      setStepProgress(progress);

      if (progress >= 1) {
        if (stepIndex < INTRO_STEPS.length - 1) {
          stepIndex += 1;
          stepStartTime = now;
          setCurrentStep(stepIndex);
          setStepProgress(0);

          // Play next video
          const nextVideo = videoRefs.current[stepIndex];
          if (nextVideo) {
            nextVideo.currentTime = 0;
            nextVideo.play().catch(() => {});
          }
        } else {
          // Final step complete — hands fill frame and reveal site
          setLifted(true);
          introSignal.reveal();
          setTimeout(() => {
            setGone(true);
            setPlaying(false);
          }, 800);
          return;
        }
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(brandTimer);
    };
  }, [playing]);

  if (!playing || gone) return null;

  return (
    <div
      ref={containerRef}
      aria-label="Cinematic intro sequence"
      aria-hidden={lifted}
      className={`fixed inset-0 z-[300] flex flex-col justify-between overflow-hidden bg-[#141312] text-[#f5f0eb] select-none transition-all duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        lifted ? "opacity-0 scale-105 pointer-events-none filter blur-sm" : "opacity-100 scale-100"
      }`}
    >
      {/* Background ambient warm candlelight glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.18)_0%,rgba(20,19,18,0.95)_70%)]" />

      {/* Video / Photo Media Layers */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {INTRO_STEPS.map((step, idx) => {
          const isActive = idx === currentStep;
          const isPast = idx < currentStep;
          return (
            <div
              key={step.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10 scale-100" : isPast ? "opacity-0 z-0" : "opacity-0 z-0"
              }`}
            >
              <video
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                src={step.video}
                poster={step.fallback}
                autoPlay
                muted
                playsInline
                loop={false}
                className={`size-full object-cover transition-transform duration-[3000ms] ease-out ${
                  idx === 3 && isActive ? "scale-125" : "scale-105"
                }`}
              />
              {/* Soft warm vignette & overlay mask */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-black/40 to-[#141312]/60" />
            </div>
          );
        })}
      </div>

      {/* Top Bar: Brand, Step Indicators & Skip Button */}
      <header className="relative z-20 flex items-center justify-between px-6 pt-6 md:px-12 md:pt-10">
        <div className="flex items-center gap-3">
          <div className="size-2.5 rounded-full bg-[#d4af37] animate-pulse" />
          <span className="text-xs font-mono tracking-[0.2em] uppercase text-[#d4af37]">
            Blisstherapy Mobile Massage
          </span>
        </div>

        {/* Step Progress Segment Indicators */}
        <div className="hidden sm:flex items-center gap-2">
          {INTRO_STEPS.map((step, i) => {
            const isCompleted = i < currentStep;
            const isCurrent = i === currentStep;
            return (
              <div key={step.id} className="flex flex-col items-center gap-1">
                <div className="h-1 w-12 rounded-full bg-white/20 overflow-hidden">
                  <div
                    className="h-full bg-[#d4af37] transition-all duration-100 ease-linear"
                    style={{
                      width: isCompleted ? "100%" : isCurrent ? `${stepProgress * 100}%` : "0%",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Skip Intro Button */}
        <button
          type="button"
          onClick={handleSkip}
          className="group flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-mono tracking-widest uppercase text-[#f5f0eb] backdrop-blur-md transition-all hover:border-[#d4af37] hover:bg-black/70 hover:text-[#d4af37] active:scale-95"
        >
          <span>Skip intro</span>
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </button>
      </header>

      {/* Center Cinematic Branding */}
      <main className="relative z-20 flex flex-col items-center justify-center text-center px-6">
        <div
          className={`transition-all duration-1000 ease-out transform ${
            brandVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
          }`}
        >
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37] mb-3 block">
            Central London & Soho
          </span>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl md:text-7xl lg:text-8xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#f5f0eb] via-[#d4af37] to-[#f5f0eb] drop-shadow-lg">
            Blisstherapy
          </h1>
          <p className="mt-3 text-sm md:text-base font-sans text-white/80 max-w-md mx-auto italic tracking-wide">
            Luxury spa massage delivered directly to your door
          </p>
        </div>
      </main>

      {/* Bottom Sequence Phase Subtitle */}
      <footer className="relative z-20 flex flex-col items-center pb-8 md:pb-12 px-6">
        <div className="flex flex-col items-center gap-2 max-w-lg text-center">
          <span className="text-xs font-mono tracking-widest uppercase text-[#d4af37]/90 px-3 py-1 rounded-full bg-black/40 border border-[#d4af37]/30 backdrop-blur-sm">
            {INTRO_STEPS[currentStep].badge}
          </span>
          <p className="text-sm md:text-base font-sans font-light text-white/90 drop-shadow">
            {INTRO_STEPS[currentStep].title}
          </p>
        </div>

        {/* Mobile Step Indicators */}
        <div className="flex sm:hidden items-center gap-1.5 mt-4">
          {INTRO_STEPS.map((step, i) => (
            <div
              key={step.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentStep
                  ? "w-6 bg-[#d4af37]"
                  : i < currentStep
                  ? "w-2 bg-[#d4af37]/60"
                  : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>
      </footer>
    </div>
  );
}
