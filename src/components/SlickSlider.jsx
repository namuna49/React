import React from "react";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function CustomPrevArrow(props) {
  const { onClick } = props;
  return (
    <button
      className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 
                 bg-white/20 rounded-md p-3 shadow-md hover:bg-white/40 
                 transition-all duration-300"
      onClick={onClick}
    >
      <FaChevronLeft className="text-white text-3xl" />
    </button>
  );
}

function CustomNextArrow(props) {
  const { onClick } = props;
  return (
    <button
      className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 
                 bg-white/20 rounded-md p-3 shadow-md hover:bg-white/40 
                 transition-all duration-300"
      onClick={onClick}
    >
      <FaChevronRight className="text-white text-3xl" />
    </button>
  );
}

export default function SimpleSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    autoplay: true,
    autoplaySpeed: 5000,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
  };
  const slides = [
    {
      image: "/images/04.jpg",
      centerText: "Endless Possibilities",
      Text: "Each door opens to a new world, where nature awaits.",
    },
    {
      image: "/images/02.jpg",
      centerText: "Glow Beyond Limits",
      Text: "Chasing neon trails through midnight stories.",
    },
    {
      image: "/images/03.jpg",
      centerText: "The Art of Wandering",
      Text: "Golden lights, quiet chaos, pure magic.",
    },
    {
      image: "/images/001.jpg",
      centerText: "Canvas of Dreams",
      Text: "Brushstrokes of wonder, colors untold, where imagination breathes.",
    },
  ];
  return (
    <Slider {...settings}>
      {slides.map((slide, i) => (
        <div
          key={i}
          className="relative h-[70vh] flex justify-center items-center"
        >
          <img
            src={slide.image}
            alt=""
            className="max-h-full object-cover w-full"
          />

          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
            <div className=" px-6 py-2 rounded-md">
              <h2 className="text-black text-4xl font-bold">
                {slide.centerText}
              </h2>
            </div>
            <div className="bg-[#b11620] bg-opacity-80 px-4 py-2 mt-2 rounded-md">
              <p className="text-white text-lg">{slide.Text}</p>
            </div>
          </div>
        </div>
      ))}
    </Slider>
  );
}
