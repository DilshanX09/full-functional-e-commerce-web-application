import mixer from "../assets/static-categories-images/sound-mixer.png";
import speaker from "../assets/static-categories-images/speaker.png";
import amplifier from "../assets/static-categories-images/amplifier.png";
import headphone from "../assets/static-categories-images/headphones.png";
import tool from "../assets/static-categories-images/tool.png";
import subwoofer from "../assets/static-categories-images/subwoofer.png";
import console from "../assets/static-categories-images/music-player.png";

const StaticCategoriesComponent = () => {
  return (
    <div className="container mx-auto mt-10">
      <div className="flex gap-4 p-6 cursor-pointer">
        <div
          onClick={() => (window.location.href = "/products/category/mixer/1")}
          className="rounded-full w-30 h-30 p-6 flex justify-center items-center border border-neutral-200 overflow-hidden"
        >
          <img src={mixer} alt="Category 1" className="w-14 h-14" />
        </div>
        <div
          onClick={() =>
            (window.location.href = "/products/category/speackers/1")
          }
          className="rounded-full w-30 h-30 p-6 flex justify-center items-center border border-neutral-200 overflow-hidden"
        >
          <img src={speaker} alt="Category 1" className="w-14 h-14" />
        </div>
        <div
          onClick={() =>
            (window.location.href = "/products/category/subwoofer/1")
          }
          className="rounded-full w-30 h-30 p-6 flex justify-center items-center border border-neutral-200 overflow-hidden"
        >
          <img src={subwoofer} alt="Category 1" className="w-14 h-14" />
        </div>
        <div
          onClick={() =>
            (window.location.href = "/products/category/amplifiers/1")
          }
          className="rounded-full w-30 h-30 p-6 flex justify-center items-center border border-neutral-200 overflow-hidden"
        >
          <img src={amplifier} alt="Category 1" className="w-14 h-14" />
        </div>
        <div
          onClick={() =>
            (window.location.href = "/products/category/headphone/1")
          }
          className="rounded-full w-30 h-30 p-6 flex justify-center items-center border border-neutral-200 overflow-hidden"
        >
          <img src={headphone} alt="Category 1" className="w-14 h-14" />
        </div>
        <div
          onClick={() => (window.location.href = "/products/category/tool/1")}
          className="rounded-full w-30 h-30 p-6 flex justify-center items-center border border-neutral-200 overflow-hidden"
        >
          <img src={tool} alt="Category 1" className="w-14 h-14" />
        </div>
        <div
          onClick={() =>
            (window.location.href = "/products/category/console/1")
          }
          className="rounded-full w-30 h-30 p-6 flex justify-center items-center border border-neutral-200 overflow-hidden"
        >
          <img src={console} alt="Category 1" className="w-14 h-14" />
        </div>
      </div>
    </div>
  );
};

export default StaticCategoriesComponent;
