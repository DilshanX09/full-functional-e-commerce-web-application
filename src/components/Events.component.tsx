import EventImage01 from "../assets/events-images/event-static-image-01.jpg";
import EventImage03 from "../assets/events-images/event-static-image-03.jpg";

const EventComponent = () => {
  return (
    <section className="container mx-auto my-20 w-full px-4 font-inter-regular lg:px-8">
      {/* <div className="mb-10">
        <p className="mt-2 text-xl font-inter-bold uppercase text-center text-neutral-900">
          Latest Events
        </p>
      </div> */}

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        <article className="overflow-hidden rounded-[2rem] bg-transparent">
          <div className="relative overflow-hidden rounded-[2rem]">
            <img
              src={EventImage01}
              className="h-[420px] w-full object-cover grayscale-[0.18] transition-transform duration-500 hover:scale-[1.02]"
              alt="Festival Audio Masterclass"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute bottom-8 left-8 right-2 text-black sm:max-w-[78%]">
              <h5 className="text-[24px] font-inter-bold leading-[1.05] sm:text-[28px] bg-white inline-block rounded-sm p-1">
                Festival Audio
              </h5>
              <h5 className="text-[24px] mt-1 font-inter-bold leading-[1.05] sm:text-[28px] bg-white inline-block rounded-sm p-1">
                Masterclass
              </h5>
            </div>
          </div>
        </article>

        <article className="rounded-[2rem] bg-[#ece8fb] px-6 py-6 sm:px-8 sm:py-8">
          <div className="flex h-full min-h-[420px] flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
                <span className="text-lg">•</span>
              </div>
              <div className="hidden h-px flex-1 bg-black/20 sm:block" />
            </div>

            <div className="max-w-[75%]">
              <h5 className="text-[32px] font-inter-bold leading-[0.95] tracking-tight text-black sm:text-[40px]">
                DIY Home Studio Setup Live
              </h5>
              <p className="mt-5 text-lg leading-7 text-black/75">
                Watch a live producer demonstrate essential mixer techniques and
                mic choices.
              </p>
            </div>

            <button
              type="button"
              className="inline-flex h-14 w-full items-center justify-center rounded-full bg-black px-6 text-md font-inter-medium text-white transition-colors hover:bg-white hover:text-black hover:cursor-pointer"
            >
              Learn more
            </button>
          </div>
        </article>

        <article className="overflow-hidden rounded-[2rem] bg-transparent">
          <div className="relative overflow-hidden rounded-[2rem]">
            <img
              src={EventImage03}
              className="h-[420px] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              alt="New Turntable Mixer Showcase"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-black/0 to-transparent" />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute bottom-8 left-8 right-2 text-black sm:max-w-[78%]">
              <h5 className="text-[24px] font-inter-bold leading-[1.05] sm:text-[28px] bg-white inline-block rounded-sm p-1">
                New Turntable
              </h5>
              <h5 className="text-[24px] mt-1 font-inter-bold leading-[1.05] sm:text-[28px] bg-white inline-block rounded-sm p-1">
                Mixer Showcase
              </h5>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
export default EventComponent;
