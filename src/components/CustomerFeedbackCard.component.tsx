import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const CustomerFeedbackCardComponent = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="w-full py-10 font-inter-regular container mx-auto mt-5">
      <h1 className="text-lg font-inter-medium uppercase pl-3 md:pl-3">
        What Our Clients Say
      </h1>
      <Slider {...settings} className="my-5 w-full mx-0 space-x-2">
        <div className="px-2">
          <div className="border border-[#e4e4e4] px-6 py-5 rounded-xl h-full">
            <h1 className="font-inter-medium text-lg">
              Outstanding service and quality products
            </h1>
            <p className="text-sm pt-2 text-gray-600">
              The product exceeded my expectations. Highly recommend to anyone
              looking for quality and reliability. Great customer service too!
            </p>
            <div className="flex items-center gap-3 mt-5">
              <img
                src="https://randomuser.me/api/portraits/men/1.jpg"
                alt="Profile"
                className="w-13 h-13 rounded-full"
              />
              <div>
                <p className="font-inter-medium text-[14px]">Chamod Dilshan</p>
                <p className="text-sm text-gray-500">*****dilsh@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
        <div className="px-2">
          <div className="border border-[#e4e4e4] px-6 py-5 rounded-xl h-full">
            <h1 className="font-inter-medium text-lg">
              Excellent product with great support
            </h1>
            <p className="text-sm pt-2 text-gray-600">
              Best purchase I've made in a long time. The quality is exceptional
              and the customer support team was very responsive. Would
              definitely order again!
            </p>
            <div className="flex items-center gap-3 mt-5">
              <img
                src="https://randomuser.me/api/portraits/men/2.jpg"
                alt="Profile"
                className="w-13 h-13 rounded-full"
              />
              <div>
                <p className="font-inter-medium text-[14px]">Jane Smith</p>
                <p className="text-sm text-gray-500">*****smith@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
        <div className="px-2">
          <div className="border border-[#e4e4e4] px-6 py-5 rounded-xl h-full">
            <h1 className="font-inter-medium text-lg">
              Professional and efficient service
            </h1>
            <p className="text-sm pt-2 text-gray-600">
              Amazing experience from start to finish. The team was
              professional, punctual, and delivered exactly what was promised.
              Highly satisfied with the results!
            </p>
            <div className="flex items-center gap-3 mt-5">
              <img
                src="https://randomuser.me/api/portraits/women/3.jpg"
                alt="Profile"
                className="w-13 h-13 rounded-full"
              />
              <div>
                <p className="font-inter-medium text-[14px]">Emily Jones</p>
                <p className="text-sm text-gray-500">*****jones@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
        <div className="px-2">
          <div className="border border-[#e4e4e4] px-6 py-5 rounded-xl h-full">
            <h1 className="font-inter-medium text-lg">
              Best decision for our business
            </h1>
            <p className="text-sm pt-2 text-gray-600">
              Transformed the way we operate. The solution was intuitive,
              scalable, and the support team went above and beyond. Worth every
              penny!
            </p>
            <div className="flex items-center gap-3 mt-5">
              <img
                src="https://randomuser.me/api/portraits/men/4.jpg"
                alt="Profile"
                className="w-13 h-13 rounded-full"
              />
              <div>
                <p className="font-inter-medium text-[14px]">Michael Brown</p>
                <p className="text-sm text-gray-500">*****brown@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </Slider>
    </div>
  );
};

export default CustomerFeedbackCardComponent;
