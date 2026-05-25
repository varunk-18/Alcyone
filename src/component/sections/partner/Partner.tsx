import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Partner.css";
import { partnerImages } from "../../../utils/data";

const Partner: React.FC = () => {
  const settings: import("react-slick").Settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 5000,
    slidesToShow: 9,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: false,
    swipe: false,
    accessibility: false,
    responsive: [
      {
        breakpoint: 1600,
        settings: { slidesToShow: 8 },
      },
      {
        breakpoint: 1400,
        settings: { slidesToShow: 7 },
      },
      {
        breakpoint: 1200,
        settings: { slidesToShow: 6 },
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 5 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 4 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 320,
        settings: { slidesToShow: 2 },
      },
    ],
  };

  return (
    <section className="partner">
      <div className="container-fluid p-0">
        <Slider {...settings} className="partner_slider">
          {partnerImages.concat(partnerImages).map((img, index) => (
            <div className="slider_item" key={index}>
              <img src={img} className="img-fluid" alt={`Partner ${index + 1}`} />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Partner;
