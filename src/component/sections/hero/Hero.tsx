import { useEffect, useRef } from "react";
import { heroImg, heroImg2, imgOne, imgTwo, textimg } from "../../../utils/images";
import { Link } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  const heroSectionRef = useRef<HTMLDivElement | null>(null);
  const arrowBtnRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const headerHeight = document.querySelector("header")?.clientHeight || 0;
    const dropdowns = document.querySelectorAll(".dropdown-menu");

    const ignoreSelectors = [
      ".btn",
      ".carousel-indicators",
      ".carousel-indicators *",
      "a",
      "button",
    ];

    const isOverIgnoredElement = (target: Element | null) => {
      if (!target) return false;
      return ignoreSelectors.some((selector) =>
        target.closest(selector)
      );
    };

    const handleMove = (e: MouseEvent) => {
      if (!heroSectionRef.current || !arrowBtnRef.current) return;

      const heroBox = heroSectionRef.current.getBoundingClientRect();

      const insideHero =
        e.clientX >= heroBox.left &&
        e.clientX <= heroBox.right &&
        e.clientY >= heroBox.top + headerHeight &&
        e.clientY <= heroBox.bottom;

      const overDropdown = Array.from(dropdowns).some((dropdown) =>
        dropdown.contains(e.target as Node)
      );

      const overIgnored = isOverIgnoredElement(e.target as Element);

      if (insideHero && !overDropdown && !overIgnored) {
        arrowBtnRef.current.classList.add("show");

        const x = e.clientX - arrowBtnRef.current.offsetWidth / 2;
        const y = e.clientY - arrowBtnRef.current.offsetHeight / 2;

        arrowBtnRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      } else {
        arrowBtnRef.current.classList.remove("show");
      }
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section className="hero" ref={heroSectionRef}>
      <div
        id="carouselExampleIndicators"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="5000"
      >
        <div className="carousel-inner">

          {/* SLIDE 1 */}
          <div className="carousel-item active">
            <div
              className="hero_slider"
              style={{ backgroundImage: `url(${heroImg})` }}
            >
              <div className="container">
                <div className="row align-items-center g-4">
                  <div className="col-12 col-md-8 col-lg-7 col-xxl-6">
                    <div className="hero_content">
                      <h1 className="main_heading">
                        Empowering Businesses with{" "}
                        <span className="gradient_text">AI Solutions</span>{" "}
                        Engineered for Tomorrow's
                      </h1>

                      <Link to="/contact" className="btn btn-primary">
                        <span className="btn_icon">
                          <i className="fa-regular fa-arrow-right"></i>
                        </span>
                        <span className="btn_text">Get Ready</span>
                      </Link>
                    </div>
                  </div>

                  <div className="col-12 col-md-4 col-lg-5 col-xxl-6">
                    <div className="hero_img">
                      <img src={imgOne} className="img-fluid" alt="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SLIDE 2 */}
          <div className="carousel-item">
            <div
              className="hero_slider"
              style={{ backgroundImage: `url(${heroImg2})` }}
            >
              <div className="container">
                <div className="row align-items-center g-4">
                  <div className="col-12 col-md-8 col-lg-7 col-xxl-6">
                    <div className="hero_content">
                      <h1 className="main_heading">
                        <span className="gradient_text">IT Support</span>{" "}
                        Services & Custom{" "}
                        <span className="gradient_text">Software</span>{" "}
                        Development
                      </h1>

                      <p>
                        We provide expert IT support and custom software
                        development services tailored for modern businesses.
                      </p>

                      <Link to="/contact" className="btn btn-primary">
                        <span className="btn_icon">
                          <i className="fa-regular fa-arrow-right"></i>
                        </span>
                        <span className="btn_text">Get Ready</span>
                      </Link>
                    </div>
                  </div>

                  <div className="col-12 col-md-4 col-lg-5 col-xxl-6">
                    <div className="hero_img">
                      <img src={imgTwo} className="img-fluid" alt="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* CURSOR ARROW */}
      <Link to="#" ref={arrowBtnRef} className="hero_Arwbtn">
        <div className="text_img">
          <img src={textimg} className="img-fluid" alt="" />
        </div>
        <span className="arw_circle">
          <i className="fa-solid fa-arrow-right"></i>
        </span>
      </Link>

      {/* INDICATORS */}
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="0"
          className="active"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="1"
        ></button>
      </div>
    </section>
  );
};

export default Hero;
