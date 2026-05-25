// Footer.tsx
import { Link } from 'react-router-dom';
import './Footer.css';

import { company, leadServices, footerServices, socials } from '../../utils/data';


type NavItem = { label: string; to: string };
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4 justify-content-between">
          {/* <div className="col-12 col-lg-3">
            <div className="footer_content">
              <Link to="/" className="navbar-brand">
                <img src={siteLogo} className="img-fluid" alt="Alcyone logo" loading="lazy" />
              </Link>

              <p className="footer_para">
                IT Consulting and Software <br /> Services Company
              </p>

              <ul className="social_list">
                {socials.map((s) => (
                  <li key={s.iconClass}>
                    <a href={s.href} className="social_link" aria-label={s.label} rel="noopener noreferrer">
                      <i className={s.iconClass}></i>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div> */}
          <div className="col-12 col-sm-5 col-lg-3">
            <Section title="Lead Services" items={leadServices} />
          </div>

          <div className="col-12 col-sm-3 col-lg-3">
            <Section title="Company" items={company} />
          </div>

          

          <div className="col-12 col-sm-4 col-lg-3">
            <Section title="offer services" items={footerServices} />
          </div>

          <div className="col-12">
            <div className="footer_devider"></div>
          </div>

          {/* {offices.map((item, idx) => (
            <div className="col-12 col-sm-6 col-lg-3" key={idx}>
              <div className="footer_content">
                <h4 className="footer_subheading">
                  {item.title && <>{item.title}</>}<span className="bold_text">{item.countryEmphasis}</span>
                </h4>
                <ul className="footer_sublist">
                  <li>
                    <div className="footer_link">
                      <span className="link-icon"><i className="fa-solid fa-location-dot"></i></span>
                      <span className="link_text">{item.address}</span>
                    </div>
                  </li>
                  {item.phone && (
                    <li>
                      <a href={item.phone.href} className="footer_link">
                        <span className="link-icon"><i className="fa-solid fa-phone-volume"></i></span>
                        <span className="link_text">{item.phone.text}</span>
                      </a>
                    </li>
                  )}
                  {item.email && (
                    <li>
                      <a href={item.email.href} className="footer_link">
                        <span className="link-icon"><i className="fa-regular fa-envelope"></i></span>
                        <span className="link_text">{item.email.text}</span>
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          ))} */}

          <div className="col-12">
            <div className="footer_bottom">
              <p className="footer_para">&copy; Copyright 2022-{currentYear} Alcyone Technologies Pvt Ltd, All rightsreserved.</p>
              <ul className="social_list">
                {socials.map((s) => (
                  <li key={s.iconClass}>
                    <a href={s.href} className="social_link" aria-label={s.label} rel="noopener noreferrer">
                      <i className={s.iconClass}></i>
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="footer_list">
                <li><Link to="#" className="footer_link">Sitemap</Link></li>
                <li><Link to="/privacy-policy" className="footer_link">Privacy Policy</Link></li>
                <li><Link to="#" className="footer_link">Cookies Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Section = ({ title, items }: { title: string; items: NavItem[] }) => (
  <div className="footer_content">
    <h4 className="footer_heading">{title}</h4>
    <ul className="footer_list">
      {items.map((item) => (
        <li key={item.label}>
          <Link to={item.to} className="footer_link">
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default Footer;
