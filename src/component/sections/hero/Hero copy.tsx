import "./Hero.css"
import heroImg from "../../../assets/image/hero.jpg"
import imgOne from "../../../assets/image/hero_img1.png"
import imgTwo from "../../../assets/image/hero_img2.png"
import { Link } from 'react-router-dom'

const Hero = () => {
   return (
      <section className='hero' style={{ backgroundImage: `url(${heroImg})`, }}>
         <div className="container">
            <div className="hero_slider">
               <div className="slider_item">
                <div className="row">
                  <div className="col-12 col-md-6">
                     <div className="hero_content">
                        <h1 className='main_heading'>Empowering Businesses with <span className='gradient_text'>AI  Solutions</span>  Engineered for Tomorrow's</h1>
                        <Link to="#" className="btn btn-primary"><span className='btn_text'>Get Ready</span></Link>
                     </div>
                  </div>
                  <div className="col-12 col-md-6">
                     <div className="hero_img">
                        <img src={imgOne} className='img-fluid' alt="" />
                     </div>
                  </div>
               </div>   
               </div>
               <div className="slider_item">
                <div className="row">
                  <div className="col-12 col-md-6">
                     <div className="hero_content">
                        <h1 className='main_heading'><span className='gradient_text'>IT Support</span> Services & Custom <span className='gradient_text'>Software</span> Development <br />
                           Company</h1>
                        <p>Step into the future of technology. We are an innovation catalyst rather than merely a provider of IT services. At <span className='bold_text'>Alcyone Technologies</span> , we offer expert IT support and custom software development services tailored to the evolving needs of businesses worldwide.</p>
                        <Link to="#" className="btn btn-primary"><span className='btn_text'>Get Ready</span></Link>
                     </div>
                  </div>
                  <div className="col-12 col-md-6">
                     <div className="hero_img">
                        <img src={imgTwo} className='img-fluid' alt="" />
                     </div>
                  </div>
               </div>   
               </div>               
            </div>
         </div>
      </section>
   )
}

export default Hero