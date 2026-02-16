import { FiSearch } from "react-icons/fi";
import type { FormEvent } from "react";
import type { Product } from "../types/Product.type";
import { IoClose } from "react-icons/io5";
import { useMetaInformation } from "../context/MetaInformationContext";
import { CiCircleChevRight } from "react-icons/ci";

type MiniProductCardProps = {
  setIsOpen: (e: boolean) => void;
  panelRef: React.RefObject<HTMLDivElement | null>;
  query: string;
  setQuery: (q: string) => void;
  onSubmit: (e: FormEvent) => void;
  filtered: Product[];
};

const MiniProductCardComponent = ({
  setIsOpen,
  panelRef,
  query,
  setQuery,
  onSubmit,
  filtered,
}: MiniProductCardProps) => {
  const { categories } = useMetaInformation();

  const searchHandler = () =>
    (window.location.href = `/products/search/1/?query=${query.replaceAll(
      "-",
      " "
    )}`);

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-start justify-center pt-2"
        aria-modal="true"
        role="dialog"
      >
        <div
          className="absolute inset-0 bg-black/20 backdrop-blur-[5px]"
          onClick={() => setIsOpen(false)}
        ></div>
        <div
          ref={panelRef}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-2xl w-full h-full md:h-auto md:mx-4 bg-white md:rounded-3xl"
        >
          <div className="p-2 md:p-5">
            <IoClose
              className="text-xl mb-3 md:hidden"
              onClick={() => setIsOpen(false)}
            />
            <form
              onSubmit={onSubmit}
              className="flex items-center w-full py-2 border border-gray-100 rounded-full overflow-hidden"
            >
              <div className="relative hidden md:block">
                <select className="pl-4 pr-4 text-sm font-inter-regular bg-transparent text-neutral-700">
                  <option>SHOP BY CATEGORIES</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-px h-6 bg-neutral-300 mx-3 hidden md:block"></div>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-grow font-inter-regular px-4 md:px-2 pr-1 py-2.5 text-sm bg-transparent border-none outline-none text-neutral-900 placeholder-neutral-500"
                placeholder="Search product here..."
                type="search"
              />
              <button
                onClick={searchHandler}
                className="p-2.5 text-neutral-500 cursor-pointer hover:text-primary transition-colors"
                type="submit"
              >
                <FiSearch className="text-xl mr-2" />
              </button>
            </form>

            <div className="mt-4">
              <h4 className="text-black font-inter-medium">
                Popular search terms
              </h4>
              <div className="flex items-center justify-between mt-2">
                <div className="flex flex-wrap gap-2 mt-3 font-inter-regular">
                  <button
                    onClick={() => setQuery("Mixers")}
                    className="px-3 py-1 bg-neutral-50 rounded"
                  >
                    Mixers
                  </button>
                  <button
                    onClick={() => setQuery("Speakers")}
                    className="px-3 py-1 bg-neutral-50 rounded"
                  >
                    Speakers
                  </button>
                  <button
                    onClick={() => setQuery("Amplifiers")}
                    className="px-3 py-1 bg-neutral-50 rounded"
                  >
                    Amplifiers
                  </button>
                </div>
                <div
                  onClick={() => (window.location.href = "/products/search/1")}
                  className="underline cursor-pointer inline-flex items-center gap-3 pt-2"
                >
                  <p>Deep Search</p>
                  <CiCircleChevRight className="text-xl" />
                </div>
              </div>
            </div>

            <div className="mt-6 divide-y divide-neutral-100 overflow-y-scroll">
              {filtered.slice(0, 5).map((p) => (
                <div key={p.id} className="py-4 flex items-start gap-4">
                  <div className="w-25 h-25 rounded flex items-center justify-center">
                    <img
                      src={import.meta.env.VITE_IMAGE_BASE_URL + p.imageUrl}
                      alt={p.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="font-inter-medium text-base text-neutral-900">
                      {p.title}
                    </div>
                    <div className="font-inter-regular text-[13px] mb-1 text-base text-neutral-500 uppercase">
                      {p.description}
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="text-xs bg-neutral-50 font-inter-regular inline-flex px-2 py-1 rounded-md uppercase">
                        {p.brandName}
                      </div>
                      <div className="text-xs bg-neutral-50 font-inter-regular inline-flex px-2 py-1 rounded-md uppercase">
                        {p.categoryName}
                      </div>
                    </div>
                    <div className="font-inter-bold text-neutral-900 mt-2">
                      LKR{" "}
                      {p.price?.toLocaleString("en-LK", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MiniProductCardComponent;
