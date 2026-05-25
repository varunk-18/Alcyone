import "./Blog.css"
import { BlogBanner, Layout } from '../../component'
import { blogDetail1, blogDetail2, blogDetail3, blogImg1, blogImg3 } from "../../utils/images"
import { Link, useParams } from "react-router-dom"
import React, { useEffect, useState } from "react"

const BlogDetail = () => {

   const { slug } = useParams();
  const [data, setData] = useState([]);
  const [contentData, setContentData] = useState([]);
  const [faq, setFaq] = useState([]);
  const [bgColor, setbgColor] = useState("#191919");
  const [textColor, settextColor] = useState("#f5f5f5");
  const [primaryColor, setprimaryColor] = useState("#f5f5f5");
  const [blogs, setBlogs] = useState([]);

  const myStyle = {
    background: bgColor,
    color: textColor,
  };
  useEffect(() => {
    const fetchBlogDetail = async () => {
      try {
        const res = await fetch(`https://api.alcyone.in/v1/api/blog/alcyone/${slug}`);
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        const response = await res.json();
        const resBlog = response?.data?.blog || {};
        setData(resBlog);
        setprimaryColor(resBlog.primary_color);
        if (resBlog.background_color === "#f5f5f5") {
          settextColor("#191919");
          setbgColor("#f5f5f5");
        } else {
          settextColor("#f5f5f5");
          setbgColor("#191919");
        }

        setContentData(resBlog.sections || []);
        setFaq(resBlog.faq_content || {});
      } catch (error) {
        console.error("Error fetching blog detail:", error);
      }
    };

    const fetchBlogs = async () => {
      try {
        const res = await fetch(`https://api.alcyone.in//v1/api/blog/alcyone`);
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        const response = await res.json();
        setBlogs(response?.data?.blogs || []);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogDetail();
    fetchBlogs();

  }, [slug]);


  const currentBlogIndex =
    blogs.length > 0 ? blogs.findIndex((blog) => blog.slug === slug) : -1;

  const prevBlog = currentBlogIndex > 0 ? blogs[currentBlogIndex - 1] : null;

  const nextBlog =
    currentBlogIndex < blogs.length - 1 ? blogs[currentBlogIndex + 1] : null;


   return (
      <Layout>
         <BlogBanner
            BlogImg={data?.banner_image}
         />
         <section className="blog-detail">
               <div className="emoji">
                           <img src={`${data?.blog_icon}`} alt="" />
                        </div>
            <div className="container">
               
               <div className="row g-3 g-md-4 g-xl-5">
                  <div className="col-12 col-md-4 col-lg-4 col-xxl-3">
                     {/* <div className="table_contentBox">
                        <h2 className="table_heading">Table of Contents</h2>
                        <ul className="table_contentList">
                           <li>
                              <a href="#daily_mistake" className="content_link">15 Deadly Mistakes to Avoid When Building Your MVP</a>
                           </li>
                           <li>
                              <a href="#what_MVP" className="content_link">What is MVP?</a>
                           </li>
                           <li>
                              <a href="#avoid_mistake" className="content_link">15 MVP Mistakes to Avoid</a>
                           </li>
                           <li>
                              <a href="#summing_up" className="content_link">Summing Up</a>
                           </li>
                           <li>
                              <a href="#fa_q" className="content_link">FAQs</a>
                           </li>
                        </ul>
                     </div> */}
                     <div className="table_contentBox">
                        <div className="table_flexbox">
                            <div className="backButton">
                        <Link to="/blogs"><i className="fa-solid fa-arrow-left"></i></Link>
                      </div>
                        <h2 className="table_heading">Table of Contents</h2>
                        </div>                        
                      <ul className="table_contentList"> 
                        <li><a className="content_link" href={`#mlui_heading_blog_1`}>{data?.title}</a></li>
                        {contentData.map((section, sIndex) => (
                          <React.Fragment key={sIndex}>
                            {section.contents.map((item, cIndex) => {
                              const allHeadings = [
                                ...(item.heading || []),
                                ...(item.heading2 || []),
                                ...(item.heading3 || []),
                                ...(item.heading4 || []),
                                ...(item.heading5 || [])
                              ];
                              const sortedHeadings = allHeadings.sort((a, b) => a.order - b.order);

                              return (
                                <React.Fragment key={cIndex}>
                                  {sortedHeadings.map((heading, hIndex) => (
                                    <li key={hIndex}>
                                      <a className="content_link" href={`#custom-${sIndex}${cIndex}${hIndex}`}>
                                        {heading.text}
                                      </a>
                                    </li>
                                  ))}
                                </React.Fragment>
                              );
                            })}
                          </React.Fragment>
                        ))}
                        {faq?.faq_questions?.length > 0 && (
                          <li className=''><a className="content_link" href={`blog/${slug}#blog_faq`}>FAQs</a></li>
                        )}
                      </ul>
                    </div>
                  </div>
                  <div className="col-12 col-md-8 col-lg-8 col-xxl-9">
                     <div className="blog_deatilContent">

                     
                     
                     <div className="blog_detailItem">
                        <h1 id='mlui_heading_blog_1' className="card_heading">{data?.title}</h1>
                        <p>{data?.subtitle}</p>
                      </div>
                     <div className="cmn_sec">
                        {contentData.map((section, sIndex) => (
                          <div key={sIndex} className="blog_detailItem">
                            {section.contents.map((content, cIndex) => {
                              const mergedItems = [
                                ...(content.heading?.map(h => ({ type: "heading", ...h })) || []),
                                ...(content.heading2?.map(h => ({ type: "heading2", ...h })) || []),
                                ...(content.heading3?.map(h => ({ type: "heading3", ...h })) || []),
                                ...(content.heading4?.map(h => ({ type: "heading4", ...h })) || []),
                                ...(content.heading5?.map(h => ({ type: "heading5", ...h })) || []),
                                ...(content.description?.map(d => ({ type: "description", ...d })) || []),
                                ...(content.image?.map(img => ({ type: "image", ...img })) || []),
                                ...(content.image_caption?.map(c => ({ type: "image_caption", ...c })) || [])
                              ];
                              const sortedItems = mergedItems.sort((a, b) => a.order - b.order);

                              return (
                                <div key={cIndex}>
                                  {sortedItems.map((item, iIndex) => {
                                    if (item.type === "heading") {
                                      return (
                                        <h2
                                          key={iIndex}
                                          className="card_heading"
                                          id={`custom-${sIndex}${cIndex}${iIndex}`}
                                        >
                                          {item.text}
                                        </h2>
                                      );
                                    }
                                    if (item.type === "heading2") {
                                      return (
                                        <h2
                                          key={iIndex}
                                          className="card_heading"
                                          id={`custom-${sIndex}${cIndex}${iIndex}`}
                                        >
                                          {item.text}
                                        </h2>
                                      );
                                    }
                                    if (item.type === "heading3") {
                                      return (
                                        <h3
                                          key={iIndex}
                                          className="card_heading"
                                          id={`custom-${sIndex}${cIndex}${iIndex}`}
                                        >
                                          {item.text}
                                        </h3>
                                      );
                                    }
                                    if (item.type === "heading4") {
                                      return (
                                        <h4
                                          key={iIndex}
                                          className="card_heading"
                                          id={`custom-${sIndex}${cIndex}${iIndex}`}
                                        >
                                          {item.text}
                                        </h4>
                                      );
                                    }
                                    if (item.type === "heading5") {
                                      return (
                                        <h5
                                          key={iIndex}
                                          className="card_heading"
                                          id={`custom-${sIndex}${cIndex}${iIndex}`}
                                        >
                                          {item.text}
                                        </h5>
                                      );
                                    }
                                    if (item.type === "description") {
                                      return (
                                        <div
                                          key={iIndex}
                                          dangerouslySetInnerHTML={{ __html: item.text }}
                                        />
                                      );
                                    }
                                    if (item.type === "image") {
                                      return (
                                       <figure className="blogContentImg">
                                          <img
                                            key={iIndex}
                                            src={item.image}
                                            alt={item.image_alt || "blog-image"}
                                          />
                                       </figure>
                                      );
                                    }
                                    if (item.type === "image_caption") {
                                      return (
                                        <p key={iIndex} style={{ color: primaryColor }}>
                                          {item.text}
                                        </p>
                                      );
                                    }
                                    return null;
                                  })}
                                </div>
                              );
                            })}
                          </div>
                        ))}
                     </div>

                        {/* <div className="blog_detailItem" id="daily_mistake" >
                           <h3 className="card_heading">15 Deadly Mistakes to Avoid When Building Your MVP</h3>
                           <p>Hey there, adventurers! Today, let's talk about making cool stuff - we're diving into the world of creating something awesome called an MVP. What's MVP? Not a secret code! It stands for Minimum Viable Product. Imagine it like a sneak peek, a teaser trailer, or the early version of your big idea. Making an MVP is like planting a tiny seed with big dreams of becoming a giant tree. But let's not rush! To ensure your entrepreneurial garden grows strong, we need to be smart about it. In this guide, we will talk about 15 common mistakes to avoid while working on your MVP. So, get ready for the ride, because we're about to uncover the secrets of a successful MVP journey!</p>
                        </div>
                        <div className="blog_detailItem" id="what_MVP" >
                           <h4 className="card_heading">What is MVP?</h4>
                           <p>All right, so a Minimum Viable Product (MVP) is like the stripped-down version of your new product – just the absolute must-have. Think of it as the testing phase to see if people actually like it. You launch, get feedback, tweak it, and gradually add more cool stuff based on what users want. It's a smart way to save time and not overload your first version with things people might not even care about. Please keep it simple, learn from users, and build up from there!</p>
                           <figure className="blogContentImg">
                              <img src={blogDetail1} className="img-fluid" alt="" />
                           </figure>
                        </div>
                        <div className="blog_detailItem" id="avoid_mistake" >
                           <h4 className="card_heading">15 MVP Mistakes to Avoid</h4>
                           <ul className="blog_listItem">
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Falling in Love with Your Idea:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b> Believing your idea is perfect and ignoring market feedback.</li>
                                    <li><b>Example:</b> Building an app for dog walking without researching if pet owners are willing to pay for it.</li>
                                    <li><b>Tip:</b> Conduct thorough market research, validate your assumptions, and pivot if needed.</li>
                                 </ul>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Ignoring the MVP Concept:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b> Packing your MVP with too many features, makes it bloated and expensive.</li>
                                    <li><b>Example:</b> Including a complex social media integration in a basic note-taking app.</li>
                                    <li><b>Tip:</b> Focus on the core problem your MVP solves and prioritize the essential features.</li>
                                 </ul>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading"> Lacking Clear Goals:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b>  Building an MVP without defined success metrics or user goals.</li>
                                    <li><b>Example:</b> Launching an e-commerce platform without measuring conversion rates or customer satisfaction.</li>
                                    <li><b>Tip:</b> Set clear goals for your MVP, like user acquisition, engagement, or revenue generation.</li>
                                 </ul>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Skipping Prototyping:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b> Diving head-first into development without testing your concept with users.</li>
                                    <li><b>Example:</b> Building a fitness app without prototyping different workout routines.</li>
                                    <li><b>Tip:</b> Create low-fidelity prototypes to gather early feedback and iterate before development.</li>
                                 </ul>
                                 <p className="blog_text">Ready to Transform Your MVP Experience? <a href="">Click Here</a> to Discover the Winning Formulas!</p>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Overlooking User Research:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b>Assuming you know what users want without involving them in the process.</li>
                                    <li><b>Example:</b>Building a language learning app without conducting user interviews to understand learning styles.</li>
                                    <li><b>Tip:</b>Conduct user interviews, testing, and surveys to understand user needs and pain points.</li>
                                 </ul>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Building for Everyone:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b>Trying to please every possible user, resulting in a generic and ineffective product.</li>
                                    <li><b>Example:</b>Creating a social media platform for all demographics, diluting its appeal to specific groups.</li>
                                    <li><b>Tip:</b>Define a clear target audience and tailor your MVP features to their specific needs.</li>
                                 </ul>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Feature Creep:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b>Continuously adding new features, delaying the launch, and exceeding budget.</li>
                                    <li><b>Example:</b>Constantly adding new functionalities to a task management app, distracting users from core features.</li>
                                    <li><b>Tip:</b>Prioritize ruthlessly, limit scope, and stick to the core features of your MVP.</li>
                                 </ul>
                                 <figure className="blogContentImg">
                                    <img src={blogDetail2} className="img-fluid" alt="" />
                                 </figure>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Poor Design and Usability:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b> Neglecting user interface (UI) and user experience (UX), making the MVP difficult to use.</li>
                                    <li><b>Example:</b> Launching an e-commerce site with confusing navigation and checkout process.</li>
                                    <li><b>Tip:</b> Invest in good UX/UI design, conduct usability testing, and ensure a smooth user experience.</li>
                                 </ul>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Ignoring Analytics and Feedback:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b>  Launching your MVP and ignoring user data and feedback.</li>
                                    <li><b>Example:</b> Building a fitness app without analyzing user activity data to identify areas for improvement.</li>
                                    <li><b>Tip:</b> Actively monitor analytics, gather user feedback, and iterate on your MVP based on data-driven insights.</li>
                                 </ul>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Inadequate Testing:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b> Releasing a buggy MVP, damaging user experience and brand reputation.</li>
                                    <li><b>Example:</b> Launching a food delivery app with frequent crashes and order errors.</li>
                                    <li><b>Tip:</b> Conduct thorough testing throughout the development process to ensure a smooth and bug-free product.</li>
                                 </ul>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading"> Insufficient Marketing and Promotion:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b> Building a great MVP but failing to reach your target audience.</li>
                                    <li><b>Example:</b>  Launching a meditation app without promoting it on relevant channels like yoga and wellness communities.</li>
                                    <li><b>Tip:</b> Develop a solid marketing strategy and leverage targeted channels to reach your ideal customers.</li>
                                 </ul>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Underestimating Development Time and Cost:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b> Underestimating the time and resources needed to build your MVP, leading to delays and overspending.</li>
                                    <li><b>Example:</b> Underestimating the complexity of building a secure payment system for your e-commerce MVP.</li>
                                    <li><b>Tip:</b> Create realistic timelines and budget estimates, considering all development needs and potential challenges.</li>
                                 </ul>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Choosing the Wrong Technology Stack:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b> Selecting the wrong technology for your MVP, hindering future development and scalability.</li>
                                    <li><b>Example:</b> Building a mobile app with a complex backend framework, making it difficult to maintain and update.</li>
                                    <li><b>Tip:</b> Choose a technology stack that aligns with your MVP's needs and future vision.</li>
                                 </ul>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Neglecting Legal and Regulatory Compliance:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b> Ignoring data privacy regulations or intellectual property laws, leading to legal issues and penalties.</li>
                                    <li><b>Example:</b> Launching a social media platform without implementing user data security measures.</li>
                                    <li><b>Tip:</b> Seek legal counsel to ensure your MVP complies with relevant regulations and protects user data.</li>
                                 </ul>
                              </li>
                              <li className="blog_listItem_li">
                                 <h5 className="blog_listHeading">Giving Up Too Soon:</h5>
                                 <ul className="blog_sublist">
                                    <li><b>Mistake:</b> Ditching your MVP too early after bumps in the road.</li>
                                    <li><b>Example:</b> Ditching your fitness app after low initial downloads instead of analyzing usage data and improving workouts.</li>
                                    <li><b>Tip:</b> MVPs are learning tools, not instant successes. Analyze, adapt, and keep iterating!</li>
                                 </ul>
                                 <figure className="blogContentImg">
                                    <img src={blogDetail3} className="img-fluid" alt="" />
                                 </figure>
                              </li>
                           </ul>
                        </div>
                        <div className="blog_detailItem" id="summing_up">
                           <h3 className="card_heading">Summing Up</h3>
                           <p>So, fellow adventurers, here's the golden rule for your MVP journey: keep learning, keep adapting, and keep growing. These 15 mistakes are your trusty map to navigate the exciting twists and turns. Remember, your MVP isn't just a product; it's a tool for learning and improving. So, gear up, stay curious, and watch your entrepreneurial garden flourish! Happy building!</p>
                           <p>Take Your MVP Quest to New Heights with <b>Alcyone's</b> Support. Get in Touch to Safeguard Your Entrepreneurial Journey from Common Pitfalls. Let’s Build Success Together!</p>
                        </div>
                        <div className="blog_detailItem" id="fa_q">
                           <h3 className="card_heading">FAQ's</h3>
                           <div className="accordion csmt_accordition" id="accordionExample">
                              <div className="accordion-item">
                                 <h2 className="accordion-header">
                                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                       Question
                                    </button>
                                 </h2>
                                 <div id="collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                       <p>Answer</p>
                                    </div>
                                 </div>
                              </div>
                           </div>
                           <p className="posted-date text-end"><b>Posted Date :</b> 21-08-2025</p>
                        </div> */}
                     </div>
                     {/* <div className="other_blog">
                        <div className="row">
                           <div className="col-12 col-lg-6">
                               <div className="blog_item">
                                <Link to="" className="blog_link"></Link>
                                <figure className="blog_img mb-0">
                                    <img src={blogImg3} className="img-fluid img_cover" alt="" />
                                </figure>
                                <div className="blog_content">
                                    <h6 className="card_heading">15 Deadly Mistakes to Avoid When Building Your MVP</h6>
                                    <span className="blog_date">04-12-2025</span>
                                </div>
                            </div>
                           </div>
                        </div>
                     </div> */}
                  </div>
               </div>
            </div>
         </section>
      </Layout>
   )
}

export default BlogDetail