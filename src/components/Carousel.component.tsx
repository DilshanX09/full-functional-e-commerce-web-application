import { useState, useEffect, useRef } from "react";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";

import Mixer from '../assets/images/Mixer.png';
import Moniter from '../assets/images/Moniters.png';
import Speacker from '../assets/images/Speacker-boxes.png';
import Bin from '../assets/images/bin.png';
import type { SlideData } from "../types/Slidebar.type";

const slides: SlideData[] = [
     {
          id: 1,
          title: "Custom Speaker Box Solutions",
          description: "Professional custom-built speaker enclosures for cars, vans, trucks, buses, and commercial vehicles. Perfectly fitted to your vehicle with premium sound quality. Transform your ride into a mobile concert hall.",
          image: Bin,
     },
     {
          id: 2,
          title: "Elevate Your Sound",
          description: "Professional-grade audio mixers with advanced channel control and superior sound quality. Whether you're producing music, hosting live events, or creating content, achieve the perfect mix every time.",
          image: Mixer,
     },
     {
          id: 3,
          title: "Power Your Performance",
          description: "Premium PA speakers delivering crystal-clear sound and powerful bass. Built for concerts, events, and professional audio installations. Experience unmatched clarity and room-filling sound.",
          image: Speacker,
     },
     {
          id: 4,
          title: "Studio Precision Sound",
          description: "Professional studio monitors engineered for accurate sound reproduction. Perfect for music production, mixing, and mastering. Hear every detail with flat-response clarity.",
          image: Moniter,
     },
];

const CarouselComponent = () => {
     const [currentSlide, setCurrentSlide] = useState(0);
     const [isAnimating, setIsAnimating] = useState(false);
     const slidesContainerRef = useRef(null);
     const animationTimeoutRef = useRef<number | null>(null);

     const isAnimatingRef = useRef(false);

     const goToSlide = (index: number) => {
          if (isAnimatingRef.current) return;

          isAnimatingRef.current = true;
          setIsAnimating(true);
          setCurrentSlide(index);

          // Clear any existing timeout
          if (animationTimeoutRef.current) {
               clearTimeout(animationTimeoutRef.current);
          }

          // Set timeout to match CSS transition duration
          animationTimeoutRef.current = window.setTimeout(() => {
               isAnimatingRef.current = false;
               setIsAnimating(false);
          }, 650);
     };

     useEffect(() => {
          const handleKeyDown = (e: KeyboardEvent) => {
               if (e.repeat) return;
               if (isAnimatingRef.current) return;

               if (e.key === "ArrowLeft") {
                    const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
                    goToSlide(prevIndex);
               } else if (e.key === "ArrowRight") {
                    const nextIndex = (currentSlide + 1) % slides.length;
                    goToSlide(nextIndex);
               }
          };

          window.addEventListener("keydown", handleKeyDown);
          return () => {
               window.removeEventListener("keydown", handleKeyDown);
          };
     }, [currentSlide]);

     useEffect(() => {
          return () => {
               if (animationTimeoutRef.current) {
                    clearTimeout(animationTimeoutRef.current);
               }
          };
     }, []);

     return (
          <div className="relative w-full h-screen min-h-[550px] bg-[#212121] overflow-hidden">
               <div className="relative w-full h-full flex items-center justify-center">
                    <div className="relative w-full h-full max-w-[1440px] mx-auto">
                         <div className="absolute inset-0 flex flex-col lg:flex-row items-center justify-between px-6 py-12 lg:py-0">
                              {/* Left Content */}
                              <div className="w-full lg:w-1/2 z-10 space-y-6 lg:space-y-8 text-center lg:text-left">
                                   {/* Title with decorative line */}
                                   <div className="space-y-4">
                                        <h1
                                             key={`title-${currentSlide}`}
                                             className="text-white text-3xl md:text-3xl flex items-center gap-3 font-bold lg:text-[40px] max-w-full mx-auto lg:mx-0 animate-fadeIn"
                                        >
                                             <div className="h-8 w-1 bg-white" />
                                             <p>{slides[currentSlide].title}</p>
                                        </h1>

                                        <svg width="120" height="8" viewBox="0 0 120 8" fill="none" className="animate-fadeIn">
                                             <path d="M2 6C20 2 40 2 60 4C80 6 100 6 118 4" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                   </div>

                                   {/* Description */}
                                   <p
                                        key={`desc-${currentSlide}`}
                                        className="text-[#b3adad] md:text-lg max-w-full mx-auto lg:mx-0 leading-relaxed animate-fadeIn"
                                   >
                                        {slides[currentSlide].description}
                                   </p>

                                   {/* Buttons */}
                                   <div className="flex gap-3 justify-center lg:justify-start">
                                        <button className="inline-flex items-center gap-2 text-white text-sm hover:gap-3 transition-all duration-300">
                                             <span>Explore</span>
                                             <BiChevronRight className="w-4 h-4" />
                                        </button>

                                        <button className="inline-flex items-center gap-2 text-white text-sm hover:gap-3 transition-all duration-300">
                                             <span>Shop now</span>
                                             <BiChevronRight className="w-4 h-4" />
                                        </button>
                                   </div>

                                   {/* Navigation Arrows */}
                                   <div className="flex items-center gap-3 justify-center lg:justify-start pt-4">
                                        <button
                                             onClick={() => {
                                                  const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
                                                  goToSlide(prevIndex);
                                             }}
                                             disabled={isAnimating}
                                             className="w-9 h-9 rounded-full bg-[#3A3A3A] flex items-center justify-center hover:bg-[#4A4A4A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                             aria-label="Previous slide"
                                        >
                                             <BiChevronLeft className="w-5 h-5 text-white" />
                                        </button>
                                        <button
                                             onClick={() => {
                                                  const nextIndex = (currentSlide + 1) % slides.length;
                                                  goToSlide(nextIndex);
                                             }}
                                             disabled={isAnimating}
                                             className="w-9 h-9 rounded-full bg-[#3A3A3A] flex items-center justify-center hover:bg-[#4A4A4A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                             aria-label="Next slide"
                                        >
                                             <BiChevronRight className="w-5 h-5 text-white" />
                                        </button>
                                   </div>

                                   {/* Slide Indicators */}
                                   <div className="flex items-center gap-2 justify-center lg:justify-start">
                                        {slides.map((_, index) => (
                                             <button
                                                  key={index}
                                                  onClick={() => goToSlide(index)}
                                                  disabled={isAnimating}
                                                  className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide
                                                       ? "w-8 bg-white"
                                                       : "w-2 bg-[#3A3A3A] hover:bg-[#4A4A4A]"
                                                       } disabled:cursor-not-allowed`}
                                                  aria-label={`Go to slide ${index + 1}`}
                                             />
                                        ))}
                                   </div>
                              </div>

                              {/* Right Image Section with 3D Effect */}
                              <div className="w-full lg:w-1/2 h-[500px] lg:h-full flex items-center justify-center mt-8 lg:mt-0" style={{ perspective: '2000px' }}>
                                   <div ref={slidesContainerRef} className="relative w-full h-full max-w-[600px] lg:max-w-none">
                                        {slides.map((slide, index) => {
                                             const offset = index - currentSlide;
                                             const isActive = index === currentSlide;
                                             const absOffset = Math.abs(offset);

                                             return (
                                                  <div
                                                       key={slide.id}
                                                       className="absolute inset-0 ease-out"
                                                       style={{
                                                            transform: `
                          translateX(${offset * 100}%)
                          translateZ(${isActive ? "50px" : "0px"})
                          rotateY(${offset * -15}deg)
                          scale(${isActive ? 1.05 : 0.9})
                        `,
                                                            opacity: absOffset > 1 ? 0 : (isActive ? 1 : 0.3),
                                                            zIndex: isActive ? 10 : 1,
                                                            transformStyle: "preserve-3d",
                                                            pointerEvents: isActive ? "auto" : "none",
                                                            transition: 'transform 0.6s ease-out, opacity 0.6s ease-out',
                                                       }}
                                                  >
                                                       <div className="w-full h-full flex items-center justify-center">
                                                            <img
                                                                 src={slide.image}
                                                                 alt={slide.title}
                                                                 className="w-full h-full object-contain"
                                                                 style={{
                                                                      filter: isActive
                                                                           ? "drop-shadow(0 25px 50px rgba(0,0,0,0.5))"
                                                                           : "drop-shadow(0 10px 25px rgba(0,0,0,0.3))",
                                                                      transition: 'filter 0.6s ease-out',
                                                                 }}
                                                            />
                                                       </div>
                                                  </div>
                                             );
                                        })}
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default CarouselComponent;