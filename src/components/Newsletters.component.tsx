const NewslettersComponent = () => {
  return (
    <section className="container mx-auto lg:px-8 mb-10">
      <div className="rounded-[2rem] mx-auto bg-[#b88df0] px-6 py-8 sm:px-10 sm:py-10 lg:px-16 lg:py-12">
        <div className="mx-auto max-w-4xl text-center text-black">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <h2 className="text-2xl font-inter-medium tracking-tight sm:text-2xl lg:text-5xl">
              Subscribe to our Newsletter
            </h2>
          </div>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-7 text-black/90 sm:text-base lg:text-[18px]">
            Get updates on new product launches, special discounts, and event
            announcements before they go public.
          </p>

          <div className="mx-auto mt-10 flex max-w-xl flex-col items-stretch justify-center overflow-hidden rounded-full bg-white sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="h-14 w-full bg-transparent font-inter-medium px-6 text-md text-neutral-900 outline-none placeholder:text-neutral-500 sm:h-16"
              aria-label="Email address"
            />
            <button
              type="button"
              className="h-14 shrink-0 bg-black px-8 text-md font-inter-medium text-white transition-colors hover:bg-neutral-800 sm:h-16 sm:px-10"
            >
              Get started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default NewslettersComponent;
