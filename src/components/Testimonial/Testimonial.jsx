import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa6';
const testimonialData = [
  {
    id: 1,
    name: "Victor",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    name: "Satya Nadella",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    name: "Virat Kohli",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/103/103",
  },
  {
    id: 4,
    name: "Elon Musk",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/104/104",
  },
  {
    id: 5,
    name: "Bill Gates",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/105/105",
  },
  {
    id: 6,
    name: "Mark Zuckerberg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/106/106",
  },
];
const Testimonial = () => {
  return (
    <div className='py-10 mb-10'>
        <div className='container'>
            {/*Header Section*/}
              <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary">
            What our customer say
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Testimonials
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit
            asperiores modi Sit asperiores modi
          </p>
        </div>

        {/*Testimonial Cards */}
        <div data-aos="zoom-in">
         
         <Swiper
  modules={[Autoplay]}
  slidesPerView={1}
  spaceBetween={20}
  autoplay={{
    delay: 3000,
    disableOnInteraction: false,
  }}
  breakpoints={{
    640: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  }}
>
       <div >
             {testimonialData.map((data) => (
  <SwiperSlide key={data.id}>
  <div className='my-6'>

      <div
      className="flex flex-col gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl
       dark:bg-gray-800 bg-primary/10 relative"
    >
      <div className="mb-4">
        <img
          src={data.img}
          alt={data.name}
          className="w-20 h-20 rounded-full"
        />
      </div>

      <div className="flex flex-col items-center">
        <div className='space-y-3'>

             <p className="text-xs text-gray-400">{data.text}</p>
        <h2 className="text-xl font-bold text-black/80 dark:text-light">{data.name}</h2>
  
        </div>
       
      </div>

      <FaQuoteRight className=" text-black/20 text-4xl absolute top-14  rotate-10 right-8 text-6xl text-primary/20" />


    </div>
  </div>
  </SwiperSlide>
))}

       </div>


            </Swiper>


        </div>

        </div>
      
    </div>
  )
}

export default Testimonial
