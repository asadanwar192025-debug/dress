import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import image1 from "../../assets/hero/sale.png";
import image2 from "../../assets/hero/shopping.png";
import image3 from "../../assets/hero/women.png";

const ImageList = [
  {
    id: 1,
    img: image1,
    title: "Upto 50% off on all Men's Wear",
    description:
      "Grab the best deals on men's fashion. Limited time offer on premium clothing collection.",
  },
  {
    id: 2,
    img: image2,
    title: "30% off on all Women's Wear",
    description:
      "Discover stylish women's outfits at unbeatable prices. New arrivals every week.",
  },
  {
    id: 3,
    img: image3,
    title: "70% off on all Products Sale",
    description:
      "Biggest sale of the year on all categories. Don't miss this mega discount offer.",
  },
];

const Hero = () => {
  return (
    <div className="relative overflow-hidden min-h-[550px] sm:min-h-[650px] bg-gray-100 dark:bg-gray-950 dark:text-white flex items-center">
      {/* Background Shape */}
      <div className="h-[700px] w-[700px] bg-primary/40 absolute -top-[300px] right-0 rounded-3xl rotate-45"></div>

      <div className="container mx-auto px-4">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={50}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
        >
          {ImageList.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="grid grid-cols-1 sm:grid-cols-2 min-h-[600px] items-center">
                {/* TEXT SECTION */}
                <div className="flex flex-col justify-center gap-5 text-center sm:text-left order-2 sm:order-1">
                  <h1
                    className="text-5xl sm:text-6xl font-bold"
                    style={{
                      animation: "fadeInRight 0.8s ease-out",
                    }}
                  >
                    {item.title}
                  </h1>

                  <p
                    className="text-gray-600 dark:text-gray-300 text-sm sm:text-base"
                    style={{
                      animation: "fadeInRight 1s ease-out",
                    }}
                  >
                    {item.description}
                  </p>

                  <div
                    style={{
                      animation: "fadeInUp 1.2s ease-out",
                    }}
                  >
                    <button className="bg-gradient-to-r from-primary to-secondary text-white py-2 px-6 rounded-full w-fit mx-auto sm:mx-0 hover:scale-105 transition">
                      Order Now
                    </button>
                  </div>
                </div>

                {/* IMAGE SECTION */}
                <div className="flex justify-center items-center order-1 sm:order-2">
                  <div
                    className="relative z-10"
                    style={{
                      animation: "zoomIn 1s ease-out",
                    }}
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-[280px] sm:w-[450px] object-contain"
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Hero;