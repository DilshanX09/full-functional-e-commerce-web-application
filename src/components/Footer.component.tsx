import { FaApple, FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { SiGoogleplay } from "react-icons/si";

const FooterComponent = (): React.ReactNode => {
  return (
    <footer className="text-black">
      <div className="mx-auto container px-4 py-14 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h3 className="text-[28px] font-inter-bold leading-tight uppercase text-black sm:text-[34px]">
              Sound Crafters
            </h3>
            <p className="mt-4 max-w-[400px] text-sm font-inter-regular text-black/70">
              Studio monitors, headphones, mixers, microphones, cables, and pro
              audio gear built for creators, performers, and sound engineers.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-black/20 px-5 py-4 text-sm font-inter-medium text-black/90 transition-colors hover:border-neutral-300 hover:bg-black/10"
              >
                <FaApple className="text-base" size={18} />
                Download on the App Store
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-black/20 px-5 py-4 text-sm font-inter-medium text-black/90 transition-colors hover:border-neutral-300 hover:bg-black/10"
              >
                <SiGoogleplay className="text-base" size={18} />
                Available on Google Play
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[18px] font-inter-bold text-black uppercase sm:text-[20px]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-4 text-sm font-inter-regular text-black/60">
              <li>
                <a className="transition-colors hover:text-black" href="#">
                  Home
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-black" href="#shop">
                  Shop
                </a>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-black"
                  href="#categories"
                >
                  Categories
                </a>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-black"
                  href="#products"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-black"
                  href="#special-deals"
                >
                  Deals
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[18px] font-inter-bold uppercase text-black sm:text-[20px]">
              Support
            </h3>
            <ul className="mt-5 space-y-4 text-sm font-inter-regular text-black/60">
              <li>
                <a className="transition-colors hover:text-black" href="#">
                  Shipping & returns
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-black" href="#">
                  FAQ
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-black" href="#">
                  Contact us
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-black" href="#">
                  Warranty service
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[18px] font-inter-bold uppercase text-black sm:text-[20px]">
              Store info
            </h3>
            <p className="mt-5 max-w-sm text-sm font-inter-regular text-black/70">
              Need help choosing the right audio gear? Our team is ready to
              guide you with product details, compatibility, and setup advice.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-black transition-colors hover:bg-black hover:text-white"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-black transition-colors hover:bg-black hover:text-white"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-black transition-colors hover:bg-black hover:text-white"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-black/10 pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-inter-medium text-black/60">
              @ {new Date().getFullYear()} Sound Crafters. All rights reserved.
            </p>

            <p className="text-sm font-inter-regular text-black/60">
              Premium sound gear for creators and professionals.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterComponent;
