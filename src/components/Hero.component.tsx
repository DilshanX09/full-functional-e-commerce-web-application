import { useState, useEffect } from "react";
import { BiChevronRight } from "react-icons/bi";
import { CiStar } from "react-icons/ci";
import { AiOutlineSafety } from "react-icons/ai";
import { TbTargetArrow } from "react-icons/tb";

import event_audio_speakers from "../assets/images/event-audio-solution.jpg";

interface CtaButtonProps {
  label: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}

interface BadgeProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  className?: string;
}

const CtaButton: React.FC<CtaButtonProps> = ({
  label,
  variant = "primary",
  onClick,
}) => {
  const base =
    "inline-flex items-center gap-2 text-sm px-5 py-2.5 rounded-full transition-all duration-200 font-semibold";
  const styles =
    variant === "primary"
      ? `${base} text-white bg-[#212121] hover:bg-black`
      : `${base} text-[#212121] bg-white border border-[#e4e4e4] hover:bg-[#f3f3f3]`;

  return (
    <button className={styles} onClick={onClick}>
      <span>{label}</span>
      <BiChevronRight className="w-4 h-4" />
    </button>
  );
};

const FloatingBadge: React.FC<BadgeProps> = ({
  icon,
  title,
  subtitle,
  className = "",
}) => (
  <div
    className={`absolute bg-white rounded-xl px-3 py-2.5 flex items-center gap-3 z-20 border-1 border-neutral-200 ${className}`}
  >
    <span className="text-black text-xl shrink-0">{icon}</span>
    <div>
      <p className="font-semibold text-sm text-black leading-tight">{title}</p>
      <p className="text-xs text-gray-700 leading-tight">{subtitle}</p>
    </div>
  </div>
);

const HERO_TITLES: string[] = [
  "DRIVE WITH CRYSTAL-CLEAR AUDIO",
  "ELEVATE YOUR AUDIO EXPERIENCE",
  "PROFESSIONAL SOUND FOR EVERY EVENT",
  "YOUR SOUND. PERFECTLY CRAFTED.",
  "EXPERT AUDIO SOLUTIONS, UNBEATABLE QUALITY",
  "IMMERSIVE SOUND FOR UNFORGETTABLE MOMENTS",
  "SOUND CRAFTERS — YOUR AUDIO PARTNER",
  "UNLEASH THE POWER OF PREMIUM SOUND",
];

const ROTATE_INTERVAL_MS = 5_000; // 5 Seconds between title rotations
const SLIDE_DURATION_MS = 700; // matches duration-700

const HeroComponent: React.FC = () => {
  // activeIndex  → the title currently visible (centered, translateY-0)
  // animating    → true during the 700 ms slide window
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [animating, setAnimating] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      // Kick off the slide
      setAnimating(true);

      const cleanup = setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % HERO_TITLES.length);
        setAnimating(false);
      }, SLIDE_DURATION_MS);

      return () => clearTimeout(cleanup);
    }, ROTATE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);

  // We always render exactly two slides: the current one (index 0 slot)
  // and the next one (index 1 slot, positioned one full height below).
  // When `animating` is true the whole strip shifts up by one slot height,
  // sliding the current out and the next in simultaneously.
  const nextIndex = (activeIndex + 1) % HERO_TITLES.length;

  // Height of one slide slot — keep in sync with the h1 line-height.
  // Using a fixed rem value avoids JS measurement; adjust if font-size changes.
  const SLOT_HEIGHT = "4.5rem"; // ~72px, fits one line at text-5xl/6xl

  return (
    <section className="container mx-auto px-4 lg:px-8 pt-5 pb-5">
      <div className="text-center mb-5 md:mb-12">
        <div
          className="overflow-hidden mx-auto"
          style={{ height: SLOT_HEIGHT }}
        >
          <div
            className="flex flex-col"
            style={{
              transform: animating
                ? `translateY(-${SLOT_HEIGHT})`
                : "translateY(0)",
              transition: animating
                ? `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`
                : "none",
            }}
          >
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-slate-900 leading-tight shrink-0"
              style={{
                height: SLOT_HEIGHT,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {HERO_TITLES[activeIndex]}
            </h1>
            <h1
              aria-hidden="true"
              className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-slate-900 leading-tight shrink-0"
              style={{
                height: SLOT_HEIGHT,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {HERO_TITLES[nextIndex]}
            </h1>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10 items-center">
        <div className="flex flex-col gap-5">
          <span className="text-lg font-bold uppercase tracking-widest text-black">
            What We Offer
          </span>
          <p className="text-[15px] text-black leading-relaxed">
            We deliver cutting-edge sound systems for events, vehicles, and
            professional installations ensuring crystal-clear audio and
            unforgettable experiences every time.
          </p>
          <ul className="text-[14px] text-gray-700 space-y-1.5">
            <li>Event Audio Solutions</li>
            <li>Vehicle Sound Systems</li>
            <li>Professional Installation &amp; Support</li>
            <li>Custom Audio Consulting</li>
          </ul>
          <div className="flex items-center gap-3 pt-1">
            <CtaButton label="Find Your Sound" variant="primary" />
            <CtaButton label="Inquire Now" variant="secondary" />
          </div>
        </div>

        <div className="flex items-center justify-center z-0">
          <div className="relative w-full max-w-[300px] lg:max-w-[560px]">
            <div className="py-10">
              <img
                src={event_audio_speakers}
                alt="Premium line array speakers"
                className="w-full object-cover"
              />
            </div>
            <FloatingBadge
              icon={<CiStar />}
              title="High Quality"
              subtitle="Premium audio systems"
              className="top-10 right-10 translate-x-1/4"
            />
            <FloatingBadge
              icon={<AiOutlineSafety />}
              title="Trusted"
              subtitle="Industry leading brand"
              className="top-1/2 -translate-y-1/2 left-5 -translate-x-1/4"
            />
            <FloatingBadge
              icon={<TbTargetArrow />}
              title="Expert Support"
              subtitle="24/7 professional help"
              className="bottom-5 right-0 translate-x-1/4"
            />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <span className="text-lg font-bold uppercase tracking-widest text-black">
            Vehicle Solution
          </span>
          <p className="text-[15px] text-black leading-relaxed">
            Premium audio installations for cars and vehicles with crystal-clear
            sound and powerful performance. Experience enhanced driving with
            immersive audio technology.
          </p>
          <ul className="text-[14px] text-gray-700 space-y-1.5">
            <li>Custom installation services</li>
            <li>High-fidelity sound quality</li>
            <li>Professional support</li>
          </ul>
          <div className="flex items-center gap-3 pt-1">
            <CtaButton label="Explore" variant="primary" />
            <CtaButton label="Shop Now" variant="secondary" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroComponent;
