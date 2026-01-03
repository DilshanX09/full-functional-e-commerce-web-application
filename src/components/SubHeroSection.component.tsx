import { BiChevronRight } from "react-icons/bi";

import event_audio_speakers from "../assets/images/event-audio-solution.jpg";
import { CiStar } from "react-icons/ci";
import { AiOutlineSafety } from "react-icons/ai";
import { TbTargetArrow } from "react-icons/tb";

const SubHeroSectionComponent = () => {
  return (
    <section className="container mx-auto px-4 lg:px-8 pt-12 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
        <div className="rounded-2xl flex items-center min-h-[320px] md:min-h-[370px] overflow-visible md:col-span-3 relative">
          <div className="w-full grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-4 items-center">
            <div className="flex flex-col justify-center">
              <button className="bg-[#151515] w-25 rounded-full inline-block text-white text-[13px] px-3 py-1 font-inter-regular shadow-md tracking-wide mb-2">
                SOLUTION
              </button>

              <h3 className="text-2xl md:text-3xl lg:text-3xl uppercase font-inter-bold mb-3">
                Professional Line Array Systems
              </h3>
              <p className="text-[15px] font-inter-regular text-gray-500 max-w-lg leading-relaxed">
                Powerful line array systems engineered for superior clarity,
                consistent coverage, and impactful sound delivery—ideal for live
                performances, corporate conferences, concerts, festivals, and
                large-scale professional audio events worldwide.
              </p>

              <ul className="text-[14px] font-inter-regular text-gray-500 my-2 space-y-1">
                <li>✓ Professional audio coverage</li>
                <li>✓ High-performance systems</li>
                <li>✓ Expert installation & support</li>
              </ul>

              <div className="mt-3 flex gap-3">
                <button className="inline-flex items-center gap-2 text-white bg-[#212121] hover:bg-[#111] text-sm px-4 py-2 rounded-full transition-all duration-200 font-inter-semibold">
                  <span>Explore</span>
                  <BiChevronRight className="w-4 h-4" />
                </button>
                <button className="inline-flex items-center gap-2 text-[#212121] bg-white border border-[#e4e4e4] hover:bg-[#f3f3f3] text-sm px-4 py-2 rounded-full transition-all duration-200 font-inter-semibold">
                  <span>Shop now</span>
                  <BiChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-end relative">
              <div className="flex items-end justify-center pr-10">
                <img
                  src={event_audio_speakers}
                  alt="Line array speakers"
                  className="w-full max-w-[260px] md:max-w-[270px] lg:max-w-[380px] max-h-[220px] md:max-h-[270px] lg:max-h-[390px] object-cover rounded-lg"
                />
              </div>
            </div>
            <div
              className="absolute right-14 top-12 bg-[#212121] rounded-xl p-3 animate-bounce scale-75 md:scale-100"
              style={{ animationDuration: "2s" }}
            >
              <div className="flex items-center gap-3">
                <CiStar className="text-white text-2xl" />
                <div>
                  <p className="font-inter-semibold text-sm text-white">
                    High Quality
                  </p>
                  <p className="text-xs text-gray-400">Premium audio systems</p>
                </div>
              </div>
            </div>
            <div
              className="absolute right-82 bottom-38 bg-[#212121] rounded-xl p-3 animate-bounce scale-75 md:scale-100"
              style={{ animationDelay: "0.3s", animationDuration: "2s" }}
            >
              <div className="flex items-center gap-3">
                <AiOutlineSafety className="text-white text-2xl" />
                <div>
                  <p className="font-inter-semibold text-sm text-white">
                    Trusted
                  </p>
                  <p className="text-xs text-gray-400">
                    Industry leading brand
                  </p>
                </div>
              </div>
            </div>
            <div
              className="absolute right-6 bottom-8 bg-[#212121] rounded-xl p-3 animate-bounce scale-75 md:scale-100"
              style={{ animationDelay: "0.6s", animationDuration: "2s" }}
            >
              <div className="flex items-center gap-3">
                <TbTargetArrow className="text-white text-2xl" />
                <div>
                  <p className="font-inter-semibold text-sm text-white">
                    Expert Support
                  </p>
                  <p className="text-xs text-gray-400">
                    24/7 professional help
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-[#e4e4e4] rounded-2xl flex min-h-[220px] md:min-h-[370px] overflow-visible md:col-span-1 bg-[#151515]">
          <div className="w-full h-full flex flex-col justify-between p-6">
            <div>
              <button className="bg-[#212121] inline-flex w-41 rounded-full text-white text-[13px] px-3 py-1 font-inter-regular shadow-md tracking-wide mb-2">
                VEHICLE SOLUTION
              </button>
              <h3 className="text-lg md:text-xl lg:text-2xl font-inter-bold text-white mb-3">
                Vehicle Sound Systems
              </h3>
              <p className="text-[14px] font-inter-regular text-gray-400 mb-4 leading-relaxed">
                Premium audio installations for cars and vehicles with
                crystal-clear sound and powerful performance. Experience
                enhanced driving with immersive audio technology.
              </p>
              <ul className="text-[13px] font-inter-regular text-gray-400 mb-4 space-y-2">
                <li>✓ Custom installation services</li>
                <li>✓ High-fidelity sound quality</li>
                <li>✓ Professional support</li>
              </ul>
            </div>
            <div className="flex gap-2 w-full pt-4">
              <button className="inline-flex items-center gap-2 text-white bg-[#212121] hover:bg-[#111] text-sm px-4 py-2 rounded-full transition-all duration-200 font-inter-semibold">
                <span>Explore</span>
                <BiChevronRight className="w-4 h-4" />
              </button>
              <button className="inline-flex items-center gap-2 border bg-white text-black text-sm px-4 py-2 rounded-full transition-all duration-200 font-inter-semibold">
                <span>Shop now</span>
                <BiChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubHeroSectionComponent;
