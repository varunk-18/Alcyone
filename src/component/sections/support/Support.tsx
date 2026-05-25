import Slider from "react-slick";
import './Support.css'
import { Link } from "react-router-dom";

import { techBack } from "../../../utils/images";
import { supportItems } from "../../../utils/data";

const Support = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: false,
    swipe: true,
    accessibility: true,
    responsive: [
      {
        breakpoint: 1400,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className='support' style={{ backgroundImage: `url(${techBack})` }}>
      <div className="container-fluid p-0">
        <div className="row g-0">
          <div className="col-12">
            <div className="title_box" data-aos="fade-up">
              <h5 className='section_title'>Our Digital Engineering Toolbox</h5>
              <h3 className='section_subtitle'></h3>
              <p>Navigate the Digital Landscape Seamlessly with Our Exceptional Digital <br /> Engineering Support!</p>
            </div>
          </div>
          <div className="col-12" data-aos="fade-up">
            <Slider {...settings}>
              {supportItems.map((item, idx) => (
                <Link to={item.link} className="support_Item" key={idx}>
                  <span className='item_before'></span>
                  <div className="support_content">
                    <figure className='supportImg'>
                      <img src={item.img} className='img-fluid' alt={item.heading} />
                    </figure>
                    <h3 className='supportHeading'>{item.heading}</h3>
                    <span className='supportSubheading'>{item.subheading}</span>
                    <p>{item.description}</p>
                    <div className='arrow_btn'>
                      <span className='arrow_icon'><i className="fa-solid fa-arrow-right"></i></span>
                    </div>
                  </div>
                  <span className='item_after'></span>
                </Link>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Support;
