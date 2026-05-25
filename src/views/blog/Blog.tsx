import { Innerbanner, Layout } from "../../component"
import "./Blog.css"
import { cloudBanner } from "../../utils/images";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
// import { formatDateToDDMMYYYY } from '../../utils/helper';
const Blog = () => {
        const [blogData, setBlogData] = useState([]);
    useEffect(() => {
        fetch(`https://api.alcyone.in/v1/api/blog/alcyone`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`HTTP error! Status: ${res.status}`);
                }
                return res.json();
            })
            .then((resp) => {
                console.log("resp", resp?.data?.blogs);
                setBlogData(resp?.data?.blogs || []);
            })
            .catch((err) => {
                console.error("API fetch error:", err);
            });
    }, []);
    console.log("blogData", blogData);
    return (
        <Layout>
            <Innerbanner
                headText="Technology Trends & "
                descriptionText="Insights for businesses building the future."
                headColouredText="Expertise"
                innerImg={cloudBanner}
            />
            <section className="blog">
                <div className="container">
                    <div className="row g-3 g-lg-4">
                        <div className="col-12">
                            <div className="title_box" data-aos="fade-right">
                                <h2 className="section_title">our blogs</h2>
                            </div>
                        </div>
                        {blogData.map((blogItem) => (
                             <div className="col-12 col-sm-6 col-lg-5 col-xl-4" key={blogItem.slug}>
                                <div className="blog_item">
                                    <Link to={`/blog/${blogItem?.slug}`} className="blog_link"></Link>
                                    <figure className="blog_img mb-0">
                                        <img src={`${blogItem?.banner_image}`} className="img-fluid img_cover" alt="" />
                                    </figure>
                                    <div className="blog_content">
                                        <h4 className="card_heading">{blogItem?.title}</h4>
                                         <span className="blog_date">04-12-2025</span>
                                        {/* <span className="blog_date">{formatDateToDDMMYYYY(data?.posted_on)}</span> */}
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                        {/* <div className="col-12 col-sm-6 col-lg-7 col-xl-8">
                            <div className="blog_item">
                                <Link to="/blog-details" className="blog_link"></Link>
                                <figure className="blog_img mb-0">
                                    <img src={blogImg1} className="img-fluid img_cover" alt="" />
                                </figure>
                                <div className="blog_content">
                                    <h4 className="card_heading">Explore the Metaverse World: Your Gateway to a Virtual Experience!</h4>
                                    <span className="blog_date">04-12-2025</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-5 col-xl-4">
                            <div className="blog_item">
                                <Link to="" className="blog_link"></Link>
                                <figure className="blog_img mb-0">
                                    <img src={blogImg2} className="img-fluid img_cover" alt="" />
                                </figure>
                                <div className="blog_content">
                                    <h4 className="card_heading">Java and NLP: Your Gateway to Chatbot Development!</h4>
                                    <span className="blog_date">04-12-2025</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-4">
                            <div className="blog_item">
                                <Link to="" className="blog_link"></Link>
                                <figure className="blog_img mb-0">
                                    <img src={blogImg3} className="img-fluid img_cover" alt="" />
                                </figure>
                                <div className="blog_content">
                                    <h4 className="card_heading">15 Deadly Mistakes to Avoid When Building Your MVP</h4>
                                    <span className="blog_date">04-12-2025</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-4">
                            <div className="blog_item">
                                <Link to="" className="blog_link"></Link>
                                <figure className="blog_img mb-0">
                                    <img src={blogImg1} className="img-fluid img_cover" alt="" />
                                </figure>
                                <div className="blog_content">
                                    <h4 className="card_heading">Explore the Metaverse World: Your Gateway to a Virtual Experience!</h4>
                                    <span className="blog_date">04-12-2025</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-4">
                            <div className="blog_item">
                                <Link to="" className="blog_link"></Link>
                                <figure className="blog_img mb-0">
                                    <img src={blogImg2} className="img-fluid img_cover" alt="" />
                                </figure>
                                <div className="blog_content">
                                    <h4 className="card_heading">Java and NLP: Your Gateway to Chatbot Development!</h4>
                                    <span className="blog_date">04-12-2025</span>
                                </div>
                            </div>
                        </div> */}
                    </div>
                </div>
            </section>
        </Layout>
    )
}

export default Blog