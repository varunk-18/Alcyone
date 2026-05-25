import { Link } from "react-router-dom"
import "./Build.css"
type BuildProps = {
  heading: string;
  subText: string;
  buttonText: string;
  buttonLink: string;
};
const Build = ({ heading, subText, buttonText, buttonLink }: BuildProps) => {
  return (
     <section className='lets-build'>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="build_content" data-aos="fade-up">
              <h2 className='main_heading'>{heading}</h2>
              <p>{subText}</p>

              <Link to={buttonLink} className="btn btn-primary">
                <span className="btn_icon">
                  <i className="fa-regular fa-arrow-right"></i>
                </span>

                <span className="btn_text">{buttonText}</span>
              </Link>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Build