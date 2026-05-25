import Slider from "react-slick";
import "./Business.css";
import { useRef, useEffect } from "react";
import type { Settings } from "react-slick";

export interface BusinessItem {
  img: string;
  heading: string;
  description: string;
}

export interface BusinessDataType {
  title: string;
  description: string;
  items: BusinessItem[];
}

interface BusinessProps {
  businessData: BusinessDataType;
}

const Business: React.FC<BusinessProps> = ({ businessData }) => {
  const sliderRef = useRef<Slider | null>(null);
  const currentSlideRef = useRef(0);

  const settings: Settings = {
    dots: false,
    arrows: false,
    infinite: false,
    speed: 600,
    slidesToShow: 3.5,
    slidesToScroll: 1,
    autoplay: false,
    cssEase: "linear",
    pauseOnHover: false,
    swipe: true,
    draggable: true,
    accessibility: true,

    afterChange: (index) => {
      currentSlideRef.current = index;
    },

    responsive: [
      { breakpoint: 1400, settings: { slidesToShow: 3 } },
      { breakpoint: 1200, settings: { slidesToShow: 2.8 } },
      { breakpoint: 991, settings: { slidesToShow: 2.2 } },
      { breakpoint: 767, settings: { slidesToShow: 1.7 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const sliderList = slider.innerSlider?.list;
    if (!sliderList) return;

    const totalSlides = businessData.items.length;
    let isThrottled = false;

    const onWheel = (e: WheelEvent) => {
      const current = currentSlideRef.current;
      const maxSlide =
        totalSlides - Math.ceil(Number(settings.slidesToShow));
      if (e.deltaY > 0) {
        if (current < maxSlide) {
          e.preventDefault();
          if (isThrottled) return;

          isThrottled = true;
          slider.slickNext();

          setTimeout(() => {
            isThrottled = false;
          }, 600);
        }
      }
      if (e.deltaY < 0) {
        if (current > 0) {
          e.preventDefault();
          if (isThrottled) return;

          isThrottled = true;
          slider.slickPrev();

          setTimeout(() => {
            isThrottled = false;
          }, 600);
        }
      }
    };
    sliderList.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      sliderList.removeEventListener("wheel", onWheel);
    };
  }, [businessData.items.length, settings.slidesToShow]);

  return (
    <section className="why_choose">
      <div className="container-fluid pe-0">
        <div className="row">
          <div className="col-12 col-lg-11 ms-auto"  >
            <div className="title_box" data-aos="fade-up">
              <h2 className="section_title">{businessData.title}</h2>
              <p>{businessData.description}</p>
            </div>

            <div className="business_slider" data-aos="fade-up">
              <Slider ref={sliderRef} {...settings}>
                {businessData.items.map(
                  ({ img, heading, description }, idx) => (
                    <div className="business_item" key={idx}>
                      <figure className="business_img">
                        <img
                          src={img}
                          className="img-fluid img_cover"
                          alt={heading}
                          loading="lazy"
                        />
                      </figure>
                      <div className="business_content">
                        <h4 className="card_heading">{heading}</h4>
                        <p>{description}</p>
                      </div>
                    </div>
                  )
                )}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Business;
