import { useState, useEffect, useRef } from "react";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";

import Mixer from "../assets/images/Mixer.png";
import Moniter from "../assets/images/Moniters.png";
import Speacker from "../assets/images/Speacker-boxes.png";
import Bin from "../assets/images/bin.png";
import type { SlideData } from "../types/Slidebar.type";

const slides: SlideData[] = [
  {
    id: 1,
    title: "Custom Speaker Box Solutions",
    description:
      "Professional custom-built speaker enclosures for cars, vans, trucks, buses, and commercial vehicles. Perfectly fitted to your vehicle with premium sound quality. Transform your ride into a mobile concert hall.",
    image: Bin,
  },
  {
    id: 2,
    title: "Elevate Your Sound",
    description:
      "Professional-grade audio mixers with advanced channel control and superior sound quality. Whether you're producing music, hosting live events, or creating content, achieve the perfect mix every time.",
    image: Mixer,
  },
  {
    id: 3,
    title: "Power Your Performance",
    description:
      "Premium PA speakers delivering crystal-clear sound and powerful bass. Built for concerts, events, and professional audio installations. Experience unmatched clarity and room-filling sound.",
    image: Speacker,
  },
  {
    id: 4,
    title: "Studio Precision Sound",
    description:
      "Professional studio monitors engineered for accurate sound reproduction. Perfect for music production, mixing, and mastering. Hear every detail with flat-response clarity.",
    image: Moniter,
  },
];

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

const CarouselComponent = () => {
  const [currentSlide, setCurrentSlide] = useState(3);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationTimeoutRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);

  const goToSlide = (index: number) => {
    if (isAnimatingRef.current) return;

    isAnimatingRef.current = true;
    setIsAnimating(true);
    setCurrentSlide(index);

    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
    }

    animationTimeoutRef.current = window.setTimeout(() => {
      isAnimatingRef.current = false;
      setIsAnimating(false);
    }, 800);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || isAnimatingRef.current) return;

      if (e.key === "ArrowLeft") {
        goToSlide((currentSlide - 1 + slides.length) % slides.length);
      } else if (e.key === "ArrowRight") {
        goToSlide((currentSlide + 1) % slides.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [animatingText, setAnimatingText] = useState<boolean>(false);

  const ROTATE_INTERVAL_MS = 5000;
  const SLIDE_DURATION_MS = 700;

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatingText(true);
      const cleanup = setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % HERO_TITLES.length);
        setAnimatingText(false);
      }, SLIDE_DURATION_MS);
      return () => clearTimeout(cleanup);
    }, ROTATE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);

  const nextIndex = (activeIndex + 1) % HERO_TITLES.length;
  const SLOT_HEIGHT = "4rem";

  return (
    <div className="relative w-full min-h-screen bg-[#151515] overflow-hidden flex flex-col justify-between pt-16 pb-12">
      {/* 1. TOP ANIMATED TEXT (Fixed layout) */}
      <div className="w-full text-center z-30 shrink-0 mb-4 lg:mb-10">
        <div
          className="overflow-hidden mx-auto px-4"
          style={{ height: SLOT_HEIGHT }}
        >
          <div
            className="flex flex-col"
            style={{
              transform: animatingText
                ? `translateY(-${SLOT_HEIGHT})`
                : "translateY(0)",
              transition: animatingText
                ? `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`
                : "none",
            }}
          >
            <h1
              className="text-2xl md:text-4xl lg:text-5xl font-inter-bold uppercase tracking-tight text-white shrink-0 flex items-center justify-center"
              style={{ height: SLOT_HEIGHT }}
            >
              {HERO_TITLES[activeIndex]}
            </h1>
            <h1
              aria-hidden="true"
              className="text-2xl md:text-4xl lg:text-5xl font-inter-bold uppercase tracking-tight text-white shrink-0 flex items-center justify-center"
              style={{ height: SLOT_HEIGHT }}
            >
              {HERO_TITLES[nextIndex]}
            </h1>
          </div>
        </div>
      </div>

      {/* 2. MIDDLE CAROUSEL WITH SIDE ARROWS */}
      <div className="relative w-full max-w-[1600px] mx-auto flex-1 flex items-center justify-center px-4 md:px-16">
        {/* Left Arrow */}
        <button
          onClick={() =>
            goToSlide((currentSlide - 1 + slides.length) % slides.length)
          }
          disabled={isAnimating}
          className="absolute left-4 md:left-10 z-40 w-12 h-12 md:w-14 md:h-14 rounded-full bg-black/50 flex items-center justify-center hover:bg-[#3A3A3A] hover:border-white transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
          aria-label="Previous slide"
        >
          <GoArrowLeft className="w-6 h-6 text-white group-hover:text-white transition-colors" />
        </button>

        {/* 3D Image Container */}
        <div
          className="relative w-full max-w-[900px] h-[350px] md:h-[450px]"
          style={{ perspective: "2000px" }}
        >
          {slides.map((slide, index) => {
            // Infinite loop wrapping logic for 4 items
            let offset = index - currentSlide;
            if (offset === 3) offset = -1;
            if (offset === -3) offset = 1;

            const isActive = offset === 0;
            const absOffset = Math.abs(offset);

            return (
              <div
                key={slide.id}
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  transform: `
                    translateX(${offset * 80}%)
                    translateZ(${isActive ? "50px" : "-100px"})
                    scale(${isActive ? 1.05 : 0.8})
                  `,
                  opacity: absOffset > 1 ? 0 : isActive ? 1 : 0.3,
                  zIndex: isActive ? 20 : 10,
                  transformStyle: "preserve-3d",
                  pointerEvents: isActive ? "auto" : "none",
                  transition:
                    "transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.8s ease-out",
                }}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  loading="lazy"
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>
            );
          })}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => goToSlide((currentSlide + 1) % slides.length)}
          disabled={isAnimating}
          className="absolute right-4 md:right-10 z-40 w-12 h-12 md:w-14 md:h-14 rounded-full bg-black/50 flex items-center justify-center hover:bg-[#3A3A3A] hover:border-white transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
          aria-label="Next slide"
        >
          <GoArrowRight className="w-6 h-6 text-white group-hover:text-white transition-colors" />
        </button>
      </div>

      {/* 3. BOTTOM CENTERED TEXT & INDICATORS */}
      <div className="w-full z-30 mt-8 md:mt-12 flex flex-col items-center">
        {/* Cross-fading Centered Text Container */}
        <div className="relative h-[200px] md:h-[160px] w-full max-w-3xl mx-auto px-6">
          {slides.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 flex flex-col items-center text-center transition-all duration-700 ease-in-out ${
                  isActive
                    ? "opacity-100 translate-y-0 z-10 pointer-events-auto"
                    : "opacity-0 translate-y-6 z-0 pointer-events-none"
                }`}
              >
                <h1
                  className="text-white text-2xl uppercase md:text-[38px] font-inter-medium tracking-tight mb-4 md:mb-6"
                  style={{ lineHeight: 1.2 }}
                >
                  {slide.title}
                </h1>

                <p className="text-[#b3adad] font-inter-regular text-[15px] md:text-lg leading-relaxed max-w-2xl">
                  {slide.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Slide Indicators (Centered) */}
        <div className="flex items-center gap-2 mt-4 md:mt-8">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isAnimating}
              className={`h-3 rounded-full transition-all duration-500 ${
                index === currentSlide
                  ? "w-8 bg-white"
                  : "w-3 bg-[#212121] hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarouselComponent;
