import Slider from "react-slick";
import "./Business.css";
import { useRef, useEffect, useState } from "react";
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
  const sectionRef = useRef<HTMLElement | null>(null);

  const currentSlideRef = useRef(0);
  const slidesToShowRef = useRef(3.5);
  const wheelLockRef = useRef(false);

  const [lockScroll, setLockScroll] = useState(false);

  /* ================= SLIDER SETTINGS ================= */
  const settings: Settings = {
    dots: false,
    arrows: false,
    infinite: false,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    cssEase: "cubic-bezier(0.25, 0.8, 0.25, 1)",
    swipe: true,
    draggable: true,

    afterChange: (index) => {
      currentSlideRef.current = index;
    },

    responsive: [
      {
        breakpoint: 1400,
        settings: {
          slidesToShow: 3,
          afterChange: (i) => {
            slidesToShowRef.current = 3;
            currentSlideRef.current = i;
          },
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2.8,
          afterChange: (i) => {
            slidesToShowRef.current = 2.8;
            currentSlideRef.current = i;
          },
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2.2,
          afterChange: (i) => {
            slidesToShowRef.current = 2.2;
            currentSlideRef.current = i;
          },
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1.7,
          afterChange: (i) => {
            slidesToShowRef.current = 1.7;
            currentSlideRef.current = i;
          },
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          afterChange: (i) => {
            slidesToShowRef.current = 1;
            currentSlideRef.current = i;
          },
        },
      },
    ],
  };

  /* ================= BODY SCROLL LOCK ================= */
  useEffect(() => {
    document.body.style.overflow = lockScroll ? "hidden" : "";
  }, [lockScroll]);

  /* ================= SECTION OBSERVER ================= */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setLockScroll(entry.isIntersecting);
      },
      { threshold: 0.6 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  /* ================= WHEEL CONTROL ================= */
  useEffect(() => {
    const section = sectionRef.current;
    const slider = sliderRef.current;
    if (!section || !slider || !lockScroll) return;

    const onWheel = (e: WheelEvent) => {
      if (wheelLockRef.current) return;

      const slidesToShow = slidesToShowRef.current;
      const totalSlides = businessData.items.length;
      const maxSlide = totalSlides - Math.ceil(slidesToShow);

      e.preventDefault();
      wheelLockRef.current = true;

      if (e.deltaY > 0) {
        if (currentSlideRef.current < maxSlide) {
          slider.slickNext();
        } else {
          setLockScroll(false);
        }
      } else {
        if (currentSlideRef.current > 0) {
          slider.slickPrev();
        } else {
          setLockScroll(false);
        }
      }

      setTimeout(() => {
        wheelLockRef.current = false;
      }, 650);
    };

    section.addEventListener("wheel", onWheel, { passive: false });
    return () => section.removeEventListener("wheel", onWheel);
  }, [lockScroll, businessData.items.length]);

  /* ================= JSX ================= */
  return (
    <section className="why_choose" ref={sectionRef}>
      <div className="container-fluid pe-0">
        <div className="row">
          <div className="col-12 col-lg-11 ms-auto">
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
