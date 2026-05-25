import Slider from "react-slick";
import './Technologies.css'
import { techBack } from "../../../utils/images";
import { techImages } from "../../../utils/data";

// Group images into pairs matching your "tech_griditem" structure
// const groupedImages: string[][] = [];
// for (let i = 0; i < techImages.length; i += 2) {
//   groupedImages.push(techImages.slice(i, i + 2));
// }

const groupedImages: string[][] = [];
for (let i = 0; i < techImages.length; i += 2) {
  const pair = techImages.slice(i, i + 2);
  groupedImages.push(pair.length === 1 ? [...pair, pair[0]] : pair);
}
const Technologies = () => {
const settings = {
  dots: false,
  infinite: true,
  speed: 5000,
  slidesToShow: 7,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 0,
  cssEase: "linear",
  pauseOnHover: false,
  swipe: false,
  accessibility: false,
  responsive: [
    {
      breakpoint: 1400,
      settings: {
        slidesToShow: 5,
      },
    },
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 4,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 3,
      },
    },
  ],
};

// Duplicate groups for smooth infinite scroll
const allGroups = [...groupedImages, ...groupedImages];

  return (
    <section className='technology' style={{ backgroundImage: `url(${techBack})` }}>
      <div className="container-fluid p-0">
        <div className="row g-0">
          <div className="col-12">
            <div className="title_box" data-aos="fade-up">
              <h5 className='section_title'>Our Next Level</h5>
              <h3 className='section_subtitle'>Technologies</h3>
              <p>Our experts offer integrated services and innovative products to help you harness the power of technology, streamline operations, enhance customer experiences, and drive exponential business growth.</p>
            </div>
          </div>
          <div className="col-12">
            <Slider {...settings}>
              {allGroups.map((pair, idx) => (
                <div className="tech_griditem" key={idx} style={{ display: 'flex', gap: 20 }}>
                  {pair.map((img, i) => (
                    <div className="tech_box" key={i}>
                      <img src={img} className="img_fluid" alt={`tech-image-${idx * 2 + i + 1}`} />
                    </div>
                  ))}
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Technologies
