import Slider from "react-slick";
import MAudioLogo from "../assets/brand-logos/m-audio.png";
import MackieLogo from "../assets/brand-logos/mackie-logo.png";
import OneODioLogo from "../assets/brand-logos/one-odio.png";
import RCFLogo from "../assets/brand-logos/rcf.png";
import RolandLogo from "../assets/brand-logos/roland-logo.jpg";
import ShureLogo from "../assets/brand-logos/shure-logo.png";
import SamsoneLogo from "../assets/brand-logos/samson-logo.png";
import DBXLogo from "../assets/brand-logos/dbx-logo.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const BrandsComponent = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 8000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    cssEase: "linear",
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  const logos = [
    { logo: MackieLogo, alt: "Mackie" },
    { logo: MAudioLogo, alt: "M-Audio" },
    { logo: OneODioLogo, alt: "OneOdio" },
    { logo: RCFLogo, alt: "RCF" },
    { logo: ShureLogo, alt: "Shure" },
    { logo: RolandLogo, alt: "Roland" },
    { logo: SamsoneLogo, alt: "Samson" },
    { logo: DBXLogo, alt: "DBX" },
  ];

  return (
    <>
      <div className="relative w-full pt-10 pb-30 font-inter-regular mt-10 container mx-auto px-4 lg:px-8">
        <h1 className="text-xl font-inter-bold uppercase text-center pb-10">
          OUR TRUSTED BRANDS
        </h1>
        <Slider {...settings} className="w-full mt-5">
          {logos.map((item, idx) => (
            <img
              key={idx}
              src={item.logo}
              alt={item.alt}
              className="h-16 lg:h-12 object-contain"
            />
          ))}
        </Slider>
      </div>
    </>
  );
};
export default BrandsComponent;
