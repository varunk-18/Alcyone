import "./Specialize.css"
import {  } from '../../../utils/images'
type ModernEnterprisesProps = {
  titleBold: string;
  titleText: string;
  services: {
    icon: string;
    heading: string;
    specialtext:string;
    description: string;
  }[];
};

const Specialize = ({ services, titleBold, titleText }: ModernEnterprisesProps) => {

  return (
    <section className="specialize_section">
      <div className="container">
        <div className="row g-3 g-XXL-4">
          <div className="col-12">
            <div className="title_box text-center" data-aos="fade-up">
              <h2 className="section_title">{titleBold}</h2>
              <p>{titleText}</p>
            </div>
          </div>
          {services.map((service, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4">
              <div className="specialize_item" data-aos="fade-up">
                <span className="special_icon">
                  <img src={service.icon} className="img-fluid" alt="modern_icon" />
                </span>
                <h3 className="card_heading">{service.heading}</h3>
                <span className="specializ_text">{service.specialtext}</span>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Specialize