import { useEffect, useState } from "react";
import "./Header.css";
import { Link, useLocation } from "react-router-dom";
import { aiImg, aimlImg, bigData, cloudImg, dataAnalytics, dedicateCenterImg, digitalSoftwareImg, dropImg, emdSoft, enterpriseImg, hardwareImg, iotImg, itOpreation, mlImg, mobileAppImg, prodectDevImg, resourceAugImg, siteLogo, siteLogoBlack, testingImg, uiuxImg,  } from "../../utils/images";

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [selectedImg, setSelectedImg] = useState(dropImg); // default image

    const location = useLocation(); // Get current route

  // Check if on routes that need coloured header
  // const isOnColouredRoute = ["/about", "/career", "/blog/"].includes(location.pathname);

  const isOnColouredRoute =
  ["/about", "/career"].includes(location.pathname) ||
  /^\/blog\/[^/]+$/.test(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsSticky(scrolled);
      setIsHeaderColoured(isOnColouredRoute && !scrolled);
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll(); 
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOnColouredRoute]); 
  const [isHeaderColoured, setIsHeaderColoured] = useState(false); // Add this state

  const handleNavbarToggle = () => {
    setIsNavOpen(!isNavOpen);
    document.documentElement.classList.toggle("my_class");
  };

  return (
     <header className={`header ${isSticky ? "sticky_header" : ""} ${isHeaderColoured ? "header_coloured" : ""}`}>
      <div className="container">
        <nav className="navbar navbar-expand-lg">
          <Link to="/" className="navbar-brand">
            <img src={siteLogo} className="img-fluid light_logo" alt="Logo" />
            <img src={siteLogoBlack} className="img-fluid dark_logo" alt="Logo" />
          </Link>
          <button
            className={`navbar-toggler ${isNavOpen ? "navbar_close" : ""}`}
            type="button"
            onClick={handleNavbarToggle}
          >
            <span className="navbar-toggler-icon"></span>
            <span className="navbar-toggler-icon"></span>
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`collapse navbar-collapse ${isNavOpen ? "show" : ""}`} id="collapsibleNavbar">
            <ul className="navbar-nav">
              <li className="dropdown nav-item csmt_dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                  Services
                </a>
                <div className="dropdown-menu">
                  <div className="dropdown_content">
                    <h2 className="dropdown_heading">Alcyone Services</h2>
                    <p>Discover how our services can empower your entire team.</p>
                    <figure className="dropdown_img mb-0">
                      <img src={selectedImg} className="img_fluid img_cover" alt="" />
                    </figure>
                  </div>
                  <div className="list_box">
                    <ul className="dropdown_list">
                      <li><h5 className="dropdown-header">Leading Services</h5></li>
                      <li className="d-none"><Link className="dropdown-item" onMouseEnter={() => setSelectedImg(aiImg)} to="/ai-marvels">AI Marvels</Link></li>                      
                      <li><Link className="dropdown-item" onMouseEnter={() => setSelectedImg(cloudImg)} to="/Cloud-Services">Cloud Solutions</Link></li>                   
                      <li><Link className="dropdown-item" onMouseEnter={() => setSelectedImg(dataAnalytics)} to="/data-analytics-business-intelligence">Data Analytics</Link></li> 
                      <li><Link className="dropdown-item" to="/digital-software-solutions" onMouseEnter={() => setSelectedImg(digitalSoftwareImg)}>Digital Software Solutions</Link></li>
                      <li><Link className="dropdown-item" to="/it-operations-management" onMouseEnter={() => setSelectedImg(itOpreation)}> IT operations management</Link></li>
                      <li><Link className="dropdown-item" onMouseEnter={() => setSelectedImg(dataAnalytics)} to="/enterprise-platform-engineering-services">Enterprise Platform Services</Link></li>
                      <li> <Link className="dropdown-item" to="/embedded-software-development" onMouseEnter={() => setSelectedImg(emdSoft)} > embedded software development </Link> </li>
                      <li> <Link className="dropdown-item" to="/custom-ai-ml-automation" onMouseEnter={() => setSelectedImg(aimlImg )} > custom Aiml automation solutions </Link> </li>                      
                     </ul>
                    <ul className="dropdown_list d-none">
                      <li><h5 className="dropdown-header">Core Assistance</h5></li>
                      <li><Link className="dropdown-item" to="#" onMouseEnter={() => setSelectedImg(prodectDevImg)}>Product Development and Maintenance</Link></li>
                      <li><Link className="dropdown-item" to="#" onMouseEnter={() => setSelectedImg(bigData)}>Big Data Analytics</Link></li>
                      <li><Link className="dropdown-item" to="#" onMouseEnter={() => setSelectedImg(enterpriseImg)}>Enterprises Solutions</Link></li>
                      <li><Link className="dropdown-item" to="#" onMouseEnter={() => setSelectedImg(dedicateCenterImg)}>Dedicated Development Center</Link></li>
                      <li><Link className="dropdown-item" to="#" onMouseEnter={() => setSelectedImg(resourceAugImg)}>Resource Augmentation</Link></li>
                      <li><Link className="dropdown-item" onMouseEnter={() => setSelectedImg(mlImg)} to="#">Machine Learning</Link></li>                     
                     </ul>
                     <ul className="dropdown_list d-none">
                      <li><h5 className="dropdown-header">Additional Offerings </h5></li>
                      <li><Link className="dropdown-item" to="#" onMouseEnter={() => setSelectedImg(mobileAppImg)}>Mobile App Development</Link></li>
                      <li><Link className="dropdown-item" to="#" onMouseEnter={() => setSelectedImg(uiuxImg)}>UI/UX Design</Link></li>
                      <li><Link className="dropdown-item" to="#" onMouseEnter={() => setSelectedImg(testingImg)}>Testing and QA</Link></li>                      
                      <li><Link className="dropdown-item" onMouseEnter={() => setSelectedImg(hardwareImg)} to="#">Hardware Solutions</Link></li>
                      <li><Link className="dropdown-item" onMouseEnter={() => setSelectedImg(iotImg)} to="#">IoT Connectivity</Link></li>                      
                     </ul>
                  </div>
                </div>
              </li>
              <li className="nav-item dropdown csmt_dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">About</a>
                <div className="dropdown-menu">
                   <div className="list_box">
                     <ul className="dropdown_list">
                      <li><Link className="dropdown-item" to="/gallery">gallery</Link></li>
                      <li><Link className="dropdown-item" to="/about">company</Link></li>
                      <li><Link className="dropdown-item" to="/career">Career</Link></li>                      
                     </ul>
                   </div>
                </div>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="#">
                  Our Product
                </Link>
              </li>
              <li className="nav-item dropdown csmt_dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">Work</a>
                <div className="dropdown-menu">
                   <div className="list_box">
                     <ul className="dropdown_list">
                      <li><Link className="dropdown-item" to="#">Workfolio</Link></li>
                     </ul>
                   </div>
                </div>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/blogs">
                  Blogs
                </Link>
              </li>
              {/* Baaki nav items */}
            </ul>
          </div>

          <div className="header_right">
            <Link to="/contact" className="btn btn-primary">
              <span className="btn_icon"><i className="fa-regular fa-arrow-right"></i></span>
              <span className="btn_text">Contact Us</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
