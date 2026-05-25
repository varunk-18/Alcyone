// Service.tsx
import Slider from 'react-slick';
import './Service.css';
import { services } from '../../../utils/data';

import type { JSX } from 'react';
import type { Settings, CustomArrowProps } from 'react-slick';

const NextArrow = ({ onClick }: CustomArrowProps): JSX.Element => (
  <button type="button" className="btn_arrow right next" aria-label="Next slide" onClick={onClick} >
    <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
  </button>
);

const PrevArrow = ({ onClick }: CustomArrowProps): JSX.Element => (
  <button type="button" className="btn_arrow left prev" aria-label="Previous slide" onClick={onClick} >
    <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
  </button>
);

const Service = (): JSX.Element => {
  const settings: Settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    cssEase: 'linear',
    pauseOnHover: false,
    swipe: true,
    accessibility: true,
    centerMode: true,
    centerPadding: '0px',
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 991,
        settings: { slidesToShow: 2, centerMode: false },
      },
      {
        breakpoint: 767,
        settings: { slidesToShow: 1, centerMode: false },
      },
    ],
  };

  return (
    <section className="service">
      <div className="container">
        <div className="row">
          <div className="col-12 col-sm-9 col-md-8 col-lg-7 col-xl-6">
            <div className="title_box" data-aos="fade-up">
              <h5 className="section_title">Our Expanded IT Services Portfolio</h5>
            </div>
          </div>
          <div className="col-12" data-aos="fade-up">
            <Slider {...settings}>
              {services.map(({ img, icon, heading, description }, idx) => (
                <div className="service_item" key={idx}>
                  <div className="img_box">
                    <figure className="service_img">
                      <img src={img} className="img-fluid img_cover" alt={heading} loading="lazy" />
                    </figure>
                    <div className="heading_box">
                      <h4 className="service_heading">{heading}</h4>
                    </div>
                  </div>

                  <div className="service_content">
                    <div className="content_head">
                      {icon ? (
                        <span className="service_icon">
                          <img src={icon} className="img" alt={`${heading} icon`} loading="lazy" />
                        </span>
                      ) : null}
                      <h4 className="service_heading">{heading}</h4>
                    </div>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Service;
