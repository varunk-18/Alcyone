import React, { useEffect, useRef } from "react";
import "./Expert.css";
import { Link } from "react-router-dom";
import { buildCards } from "../../../utils/data";
import { buildBack, expertBack, expertImg } from "../../../utils/images";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Expert: React.FC = () => {
  const pathRef = useRef<SVGPathElement | null>(null);
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const pathLength = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });
    gsap.to(path, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: path,
        start: "top 80%", 
        end: "bottom 20%", 
        scrub: true,       
      },
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className="build_expert">
      {/* Build Section */}
      <div className="build" style={{ backgroundImage: `url(${buildBack})` }}>
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-lg-6">
              <div className="title_box mb-0 text-center text-lg-start" data-aos="fade-up">
                <h4 className="section_title">
                  Let's Build, Improve, and Innovate Together
                </h4>
              </div>
            </div>

            <div className="col-9 col-sm-8 col-md-7 col-lg-5 col-xl-4 mx-auto">
              <div className="build_box">
                {buildCards.map((c) => (
                  <div className="build_item" key={c.title}>
                    <h4 className="build_heading">{c.title}</h4>
                    <p>{c.subtitle}</p>
                    <Link
                      to={c.to}
                      className="connect_btn"
                      aria-label={`${c.title} — connect now`}
                    >
                      <span className="connect_text">connect now</span>
                      <span className="btn_arrow right" aria-hidden="true">
                        <i className="fa-solid fa-arrow-right"></i>
                      </span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="expert" style={{ backgroundImage: `url(${expertBack})` }}>
        <div className="container">
          <div className="row g-4 align-items-center csmt_row">
            <div className="col-9 col-sm-5 col-xl-4 mx-auto">
              <div className="img_box">
                <figure className="expert_img" data-aos="zoom-in">
                  <img
                    src={expertImg}
                    className="img-fluid img_cover"
                    alt="AI expert illustration"
                    loading="lazy"
                  />
                </figure>
              </div>
            </div>

            <div className="col-12 col-sm-7 col-md-6 col-lg-6 mx-auto">
              <div className="title_box mb-0" data-aos="fade-up">
                <h4 className="section_title">Our Expert AI Solutions</h4>
                <p>Step into Intelligent Progress and Transform Your Business with</p>
                <h2 className="big_badge">
                  {["A", "l", "c", "y", "o", "n", "e"].map((letter, index) => (
                    <span className="badge_span" key={index}>
                      {letter}
                    </span>
                  ))}
                </h2>
                
                <Link to="/contact" className="btn btn-primary"> <span className="btn_icon"><i className="fa-regular fa-arrow-right"></i></span> <span className="btn_text">Connect now</span> </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="rope_box" aria-hidden="true">
        <figure className="rope_img">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 467 709"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              ref={pathRef}
              d="M2.5 0C2.49944 134.637 48.6331 212.1 326.816 289.562C526.572 345.186 546.409 728.055 132.134 705"
              stroke="#FEBA02"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
        </figure>
      </div>
    </section>
  );
};

export default Expert;
