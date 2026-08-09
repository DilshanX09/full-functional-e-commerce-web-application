import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface Feedback {
  title: string;
  avatar: string;
  description: string;
  name: string;
  email: string;
}

const CustomerFeedbackCardComponent = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 4,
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

  const feedbacks: Feedback[] = [
    {
      title: "Outstanding service and quality products",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      description:
        "The product exceeded my expectations. Highly recommend to anyone looking for quality and reliability. Great customer service too!",
      name: "Chamod Dilshan",
      email: "*****",
    },
    {
      title: "Excellent product with great support",
      avatar: "https://randomuser.me/api/portraits/men/2.jpg",
      description:
        "Best purchase I've made in a long time. The quality is exceptional and the customer support team was very responsive. Would definitely order again!",
      name: "Jane Smith",
      email: "*****",
    },
    {
      title: "Professional and efficient service",
      avatar: "https://randomuser.me/api/portraits/women/3.jpg",
      description:
        "Amazing experience from start to finish. The team was professional, punctual, and delivered exactly what was promised. Highly satisfied with the results!",
      name: "John Doe",
      email: "*****",
    },
    {
      title: "Very satisfied with the product and service",
      avatar: "https://randomuser.me/api/portraits/women/4.jpg",
      description:
        "I am extremely satisfied with the product quality and the excellent customer service. The team went above and beyond to ensure I was happy with my purchase. Highly recommend!",
      name: "Emily Johnson",
      email: "*****",
    },
    {
      title: "Exceptional quality and outstanding support",
      avatar: "https://randomuser.me/api/portraits/men/5.jpg",
      description:
        "The product quality is exceptional, and the customer support team was outstanding. They were quick to respond and resolved my issue efficiently. I am very happy with my purchase and would highly recommend this company to others.",
      name: "Michael Brown",
      email: "*****",
    },
  ];

  return (
    <div className="w-full font-inter-regular mb-30">
      <h1 className="text-xl font-inter-bold uppercase text-center">
        What Our Clients Say
      </h1>
      <Slider {...settings} className="my-15 w-full border border-[#e4e4e4] ">
        {feedbacks.map((feedback, index) => (
          <div key={index}>
            <div
              key={index}
              className="border-r border-[#e4e4e4] px-6 py-5 h-[320px] flex flex-col"
            >
              <h1 className="font-inter-medium text-lg truncate">
                {feedback.title}
              </h1>

              <p className="text-sm pt-2 text-gray-600 flex-1 line-clamp-4">
                {feedback.description}
              </p>

              <div className="flex items-center gap-3 mt-auto pt-4">
                <img
                  src={feedback.avatar}
                  alt="Profile"
                  className="w-13 h-13 rounded-full object-cover"
                />
                <div>
                  <p className="font-inter-medium text-[14px]">
                    {feedback.name}
                  </p>
                  <p className="text-sm text-gray-500">{feedback.email}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default CustomerFeedbackCardComponent;
