import { Link } from "react-router-dom"
import { Layout } from "../../component"
import { aboutbannerImg2, gallerycul13, gallerycul19, galleryImg1, galleryImg2, galleryImg4 } from "../../utils/images"
import "./About.css"

const AboutCareer = () => {
    return (
        <Layout>
            <section className="page_banner">
                <div className="container">
                    <div className="row">
                        <div className="col-12 col-md-12 col-lg-10 col-xl-7 col-xxl-6">
                            <div className="banner_content" data-aos="fade-up">
                                <h1 className="main_heading">
                                    Build Your Career With Us
                                </h1>

                                <p>
                                    Join Our Team and Lead Innovations. Be part of a culture where creativity meets cutting-edge technology. Work with global clients, solve real-world challenges, and build solutions that make an impact.
                                </p>
                                <Link to="/contact" className="btn btn-primary">
                                    <span className="btn_icon"><i className="fa-regular fa-arrow-right"></i></span>
                                    <span className="btn_text">See open positions</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="banner_after">
                    <img src={aboutbannerImg2} className="img-fluid" alt="" />
                </div>
            </section>
            <section className="event_gallery">
                <div className="container">
                    <div className="row g-3 g-xxl-4">
                        <div className="col-12 col-md-4 col-lg-3">
                            <div className="main_GallerBox">
                                <div className="event_galleryItem">
                                    <img src={galleryImg4} className="img-fluid img_cover" alt="" />
                                </div>
                                <div className="event_galleryItem">
                                    <img src={gallerycul19} className="img-fluid img_cover" alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-4 col-lg-6">
                            <div className="main_GallerBox">
                                <div className="event_galleryItem">
                                    <img src={galleryImg2} className="img-fluid img_cover" alt="" />
                                    <Link to="" className="btn btn-secondary">
                                        <span className="btn_icon"><i className="fa-regular fa-arrow-right"></i></span>
                                        <span className="btn_text">Events photos</span>
                                    </Link>
                                </div>
                                <div className="event_galleryItem">
                                    <img src={gallerycul13} className="img-fluid img_cover" alt="" />
                                    <Link to="" className="btn btn-secondary">
                                        <span className="btn_icon"><i className="fa-regular fa-arrow-right"></i></span>
                                        <span className="btn_text">Company's photos</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-4 col-lg-3">
                            <div className="main_GallerBox">
                                <div className="event_galleryItem">
                                    <img src={galleryImg1} className="img-fluid img_cover" alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="jop_opening">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="title_box text-center" data-aos="fade-up">
                                <h2 className="section_title">Current Job Openings</h2>
                            </div>
                        </div>
                        <div className="col-12">
                            <div className="job_mainBox">
                                <div className="job_box" data-aos="fade-up">
                                    <div className="job_item">
                                        <div className="job_description">
                                            <h4 className="card_heading">Project Manager</h4>
                                            <div className="job_location"><span>Onsite</span>.<span>Full Time</span></div>
                                        </div>
                                        <div className="apply_box">
                                            <Link to="/contact" className="btn btn-secondary">
                                                <span className="btn_icon"><i className="fa-regular fa-arrow-right"></i></span>
                                                <span className="btn_text">Apply Now</span>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="job_item">
                                        <div className="job_description">
                                            <h4 className="card_heading">Business Development Executive</h4>
                                            <div className="job_location"><span>Onsite</span>.<span>Full Time</span></div>
                                        </div>
                                        <div className="apply_box">
                                            <Link to="/contact" className="btn btn-secondary">
                                                <span className="btn_icon"><i className="fa-regular fa-arrow-right"></i></span>
                                                <span className="btn_text">Apply Now</span>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="job_item">
                                        <div className="job_description">
                                            <h4 className="card_heading">Php Developer</h4>
                                            <div className="job_location"><span>Onsite</span>.<span>Full Time</span></div>
                                        </div>
                                        <div className="apply_box">
                                            <Link to="/contact" className="btn btn-secondary">
                                                <span className="btn_icon"><i className="fa-regular fa-arrow-right"></i></span>
                                                <span className="btn_text">Apply Now</span>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="job_item">
                                        <div className="job_description">
                                            <h4 className="card_heading">Dot Net Developer</h4>
                                            <div className="job_location"><span>Onsite</span>.<span>Full Time</span></div>
                                        </div>
                                        <div className="apply_box">
                                            <Link to="/contact" className="btn btn-secondary">
                                                <span className="btn_icon"><i className="fa-regular fa-arrow-right"></i></span>
                                                <span className="btn_text">Apply Now</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="job_box" data-aos="fade-up">
                                    <div className="job_item">
                                        <div className="job_description">
                                            <h4 className="card_heading" style={{color:'var(--text_blue)'}}>Can’t find a role that fits you?</h4>
                                            <p>No worries — great talent is always welcome at Alcyone. Share your CV and let’s stay in touch!</p>
                                        </div>
                                        <div className="apply_box">
                                            <Link to="" className="btn btn-primary">
                                                <span className="btn_icon"><i className="fa-regular fa-arrow-right"></i></span>
                                                <span className="btn_text">Send Open Application</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>                            
                        </div>
                        
                    </div>
                </div>

            </section>
        </Layout>
    )
}

export default AboutCareer