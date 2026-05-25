import Slider from "react-slick";
import "./ModernEnterprises.css";
import { useRef, useEffect, useState } from "react";
import type { Settings } from "react-slick";

type ModernService = {
  icon: string;
  heading: string;
  description: string;
};

type ModernEnterprisesProps = {
  titleBold: string;
  titleText: string;
  services: ModernService[];
};

const ModernEnterprises: React.FC<ModernEnterprisesProps> = ({
  services,
  titleBold,
  titleText,
}) => {
  const sliderRef = useRef<Slider | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const currentSlideRef = useRef(0);
  const [lockScroll, setLockScroll] = useState(false);

  const slidesToShowDesktop = 4;
  const wheelLockRef = useRef(false);

  /* ================= SLIDER SETTINGS ================= */
  const settings: Settings = {
    dots: false,
    arrows: false,
    infinite: false,
    speed: 700, // ⬅ slightly slower = smoother
    slidesToShow: slidesToShowDesktop,
    slidesToScroll: 1,
    autoplay: false,
    cssEase: "cubic-bezier(0.25, 0.8, 0.25, 1)", // ⬅ smooth ease
    pauseOnHover: false,
    swipe: true,
    draggable: true,
    accessibility: true,

    afterChange: (index) => {
      currentSlideRef.current = index;
    },

    responsive: [
      { breakpoint: 1400, settings: { slidesToShow: 3 } },
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 991, settings: { slidesToShow: 2 } },
      { breakpoint: 767, settings: { slidesToShow: 1.5 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  /* ================= BODY SCROLL LOCK ================= */
  useEffect(() => {
    document.body.style.overflow = lockScroll ? "hidden" : "";
  }, [lockScroll]);

  /* ================= SECTION VISIBILITY ================= */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLockScroll(true);
        }
      },
      {
        threshold: 1,
        rootMargin: "0px 0px 20px 0px",
      }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  /* ================= SMOOTH WHEEL CONTROL ================= */
  useEffect(() => {
    const section = sectionRef.current;
    const slider = sliderRef.current;
    if (!section || !slider || !lockScroll) return;

    const totalSlides = services.length;
    const maxSlide = totalSlides - slidesToShowDesktop;

    const onWheel = (e: WheelEvent) => {
      if (wheelLockRef.current) return;

      e.preventDefault();
      wheelLockRef.current = true;

      const current = currentSlideRef.current;

      requestAnimationFrame(() => {
        // Scroll DOWN
        if (e.deltaY > 0) {
          if (current < maxSlide) {
            slider.slickNext();
          } else {
            setTimeout(() => setLockScroll(false), 120);
          }
        }

        // Scroll UP
        if (e.deltaY < 0) {
          if (current > 0) {
            slider.slickPrev();
          } else {
            setTimeout(() => setLockScroll(false), 120);
          }
        }

        setTimeout(() => {
          wheelLockRef.current = false;
        }, 650); // ⬅ synced with slick speed
      });
    };

    section.addEventListener("wheel", onWheel, { passive: false });
    return () => section.removeEventListener("wheel", onWheel);
  }, [lockScroll, services.length]);

  /* ================= JSX ================= */
  return (
    <section className="morder_enterprise" ref={sectionRef}>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="title_box text-center" data-aos="fade-up">
              <h2 className="section_title">{titleBold}</h2>
              <p>{titleText}</p>
            </div>
          </div>

          <div className="col-12 col-lg-11 ms-auto">
            <div className="modern_slider" data-aos="fade-up">
              <Slider ref={sliderRef} {...settings}>
                {services.map((service, index) => (
                  <div key={index}>
                    <div className="modernCard_item">
                      <span className="card_icon">
                        <img
                          src={service.icon}
                          className="img-fluid"
                          alt={service.heading}
                          loading="lazy"
                        />
                      </span>
                      <h3 className="card_heading">{service.heading}</h3>
                      <p>{service.description}</p>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModernEnterprises;
