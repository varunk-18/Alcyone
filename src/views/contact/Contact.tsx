import {  Layout,  PageBanner,  Partner } from "../../component"
import "./Contact.css"

const Contact = () => {
  return (
    <Layout>
      <PageBanner
      bannerText="Contact us"
      bannerColouredText=""
      descriptionText="Let's Start Something Big Together"      
      />
      <section className="contact_form pt-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-9">
              <form action="">
                <div className="contactForm">
                  <div className="form_head" data-aos="fade-up">
                     <h2 className="form_heading">Hello, Team Alcyone!</h2>
                  </div>                  
                  <div className="row gy-2 gx-4" data-aos="fade-up">
                     <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label htmlFor="f_name">Full Name</label>
                          <input type="text" className="form-control" id="f_name" name="_Fname" placeholder="Enter your name..." />
                        </div>
                     </div>
                     <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label htmlFor="e_mail">Your email</label>
                          <input type="email" className="form-control" id="e_mail" name="_Email" placeholder="Enter your email address..." />
                        </div>
                     </div>
                     <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label htmlFor="p_number">Your number</label>
                          <input type="phone" className="form-control" id="p_number" name="_Pnumber" placeholder="Enter your mobile number..." />
                        </div>
                     </div>
                     <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label htmlFor="c_name">Your Company name</label>
                          <input type="text" className="form-control" id="c_name" name="_Cname" placeholder="Enter your company name..." />
                        </div>
                     </div>
                     <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label htmlFor="ide_as">Project & Design ideas</label>
                          <select name="_idea" className="form-select" id="ide_as">
                            <option value="Select">Select</option>
                            <option value="Web Application">Web Application</option>
                            <option value="Mobile App">Mobile App</option>
                            <option value="Software Development">Software Development</option>
                            <option value="UI Design">UI Design</option>
                            <option value="Hire Resource">Hire Resource</option>
                            <option value="Cloud Services">Cloud Services</option>
                          </select>
                        </div>
                     </div>
                     <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label htmlFor="bud_get">This project has a budget of</label>
                          <select name="_budget" className="form-select" id="bud_get">
                            <option value="Select">Select</option>
                            <option value="$10k">$10k</option>
                            <option value="$10k-50k">$10k-50k</option>
                            <option value="$50k-100k">$50k-100k</option>
                            <option value="$100K+">$100K+</option>
                          </select>
                        </div>
                     </div>
                     <div className="col-12">
                        <div className="form-group">
                          <label htmlFor="text_area">Let us know more about your project idea (Optional)</label>
                          <textarea name="_textarea" className="form-control" id="text_area" placeholder="Share goals, scope, timeline, tech stack, etc."></textarea>
                        </div>
                     </div>
                     <div className="col-12">
                       <div className="btn_area">
                        <button className="btn btn-primary">
                          <span className="btn_icon"><i className="fa-regular fa-arrow-right"></i></span>
                          <span className="btn_text">Submit</span>
                        </button>
                       </div>
                     </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Partner/>
    </Layout>
  )
}

export default Contact