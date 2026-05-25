import Slider from "react-slick";
import './Technologies.css'
import { techBack } from "../../../utils/images";
import { techImages } from "../../../utils/data";

const Technologies = () => {
  // Slider settings
  const leftSliderSettings = {
    dots: false,
    infinite: true,
    speed: 10000,
    slidesToShow: 7,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: false,
    swipe: false,
    accessibility: false,
    rtl: false, // Left to right
    responsive: [
      { breakpoint: 1400, settings: { slidesToShow: 6 } },
      { breakpoint: 1200, settings: { slidesToShow:5 } },
      { breakpoint: 768, settings: { slidesToShow: 4 } },
      { breakpoint: 576, settings: { slidesToShow: 3 } },
    ],
  };

  const rightSliderSettings = {
    ...leftSliderSettings,
    rtl: true, // Right to left
  };

  // Duplicate images for smooth infinite scroll
  const allImages = [...techImages, ...techImages];

  return (
    <section className='technology' style={{ backgroundImage: `url(${techBack})` }}>
      <div className="container-fluid p-0">
        <div className="row g-0">
          <div className="col-12">
            <div className="title_box" data-aos="fade-up">
              <h5 className='section_title'>Our Next Level Technologies</h5>
              <p>Our experts offer integrated services and innovative products to help you harness the power of technology, streamline operations, enhance customer experiences, and drive exponential business growth.</p>
            </div>
          </div>

          {/* First Slider - Left to Right */}
          <div className="col-12">
            <Slider {...leftSliderSettings}>
              {allImages.map((img, idx) => (
                <div className="tech_griditem" key={idx} style={{ display: 'flex', justifyContent: 'center' }}>
                  <div className="tech_box">
                    <img src={img} className="img_fluid" alt={`tech-left-${idx + 1}`} />
                  </div>
                </div>
              ))}
            </Slider>
          </div>

          {/* Second Slider - Right to Left */}
          <div className="col-12">
            <Slider {...rightSliderSettings}>
              {allImages.map((img, idx) => (
                <div className="tech_griditem" key={idx} style={{ display: 'flex', justifyContent: 'center' }}>
                  <div className="tech_box">
                    <img src={img} className="img_fluid" alt={`tech-right-${idx + 1}`} />
                  </div>
                </div>
              ))}
            </Slider>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Technologies;
