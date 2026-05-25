import './Product.css'
import { Link } from 'react-router-dom'
import { productImg } from '../../../utils/images'

const Product = () => {
  return (
     <section className='our_product'>
      <div className="container">
         <div className="row g-4 align-items-center">
             <div className="col-12 col-md-7">
               <div className="title_box mb-0" data-aos="fade-up">
                <h5 className='section_title'>The Member Management Software</h5>
                <p>An application for the ultimate all-in-one solution. Simplify your life as <br /> a member, employee, coach or manager of an organization.</p>
                <Link to="#" className="btn btn-primary"> <span className="btn_icon"><i className="fa-regular fa-arrow-right"></i></span> <span className="btn_text">case study</span> </Link>
               </div>
             </div>
             <div className="col-12 col-md-5">
              <div className="product_img" data-aos="zoom-in">
                 <img src={productImg} className='img-fluid' alt="" />
              </div>
             </div>
         </div>
      </div>
     </section>
  )
}
export default Product