import { useEffect, useRef } from "react";
import { smartBack } from "../../../utils/images";
import "./SmartEng.css";

const SmartEng = () => {
  const listRef = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      listRef.current.forEach((item, index) => {
        if (!item) return;

        const rect = (item as { getBoundingClientRect: () => { top: number, bottom: number } }).getBoundingClientRect();
        const triggerPoint = window.innerHeight - 300;
        if (rect.top < triggerPoint && rect.bottom > 0) {
          (item as { classList: { add: (val: string) => void } }).classList.add("active");
          listRef.current.forEach((el, i) => {
            if (i !== index) (el as { classList: { remove: (val: string) => void } }).classList.remove("active");
          });
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="smart_eng">
      <figure className="smart_back">
        <img src={smartBack} className="img-fluid" alt="" />
      </figure>

      <div className="container">
        <div className="row g-4 justify-content-between">
          <div className="col-12 col-md-6 col-lg-6 col-xxl-5">
            <div className="title_box" data-aos="fade-right">
              <h2 className="section_title">Smart Engineering for a <span className="gradient_text">Future-Proof Cloud</span> </h2>
              <p>We combine automation, AI, and DevOps to make your cloud intelligent, secure, and resilient</p>
            </div>
          </div>

          <div className="col-12 col-md-6 col-xxl-5">
            <div className="smart_content">
              <ul className="smart-list">
                {[
                  "CI/CD & Infrastructure as Code",
                  "Business Continuity & DRaaS",
                  "Cloud Optimization",
                  "Advanced Networking",
                ].map((title, i) => (
                  <li
                    key={i}
                    className="list_item"
                    ref={(el: HTMLLIElement | null) => {
                     listRef.current[i] = el;   
                    }}
                  >
                    <span className="list_counter"></span>
                    <div className="list_content">
                      <h4 className="card_heading">{title}</h4>
                      <p>
                        {i === 0 && "Automate deployments with speed and accuracy."}
                        {i === 1 && "Protect your operations with instant recovery."}
                        {i === 2 && "Continuous cost and performance improvement."}
                        {i === 3 && "Low latency, secure traffic flow, and high availability."}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartEng;
