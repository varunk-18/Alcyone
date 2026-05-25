import { useEffect, useRef } from "react";
import { smartBack } from "../../../utils/images";
import "./SmartEng.css";
import type { SmartEngDataType } from "../../../utils/data";
// import type { SmartEngDataType } from "../../data/smartEngData";

interface SmartEngProps {
  smartEng: SmartEngDataType;
}

const SmartEng: React.FC<SmartEngProps> = ({ smartEng }) => {
  const listRef = useRef<HTMLLIElement[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      listRef.current.forEach((item, index) => {
        if (!item) return;
        const rect = item.getBoundingClientRect();
        const triggerPoint = window.innerHeight - 500;

        if (rect.top < triggerPoint && rect.bottom > 0) {
          item.classList.add("active");
          listRef.current.forEach((el, i) => {
            if (i !== index) el?.classList.remove("active");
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
        <img src={smartBack} className="img-fluid" alt="smart-engineering" />
      </figure>

      <div className="container">
        <div className="row g-4 justify-content-between">
          <div className="col-12 col-md-6 col-lg-6 col-xxl-5">
            <div className="title_box" data-aos="fade-up">
              <h2 className="section_title">
                {smartEng.heading}{" "}
                <span className="gradient_text">{smartEng.subHeading}</span>
              </h2>
              <p>{smartEng.description}</p>
            </div>
          </div>

          <div className="col-12 col-md-6 col-xxl-5">
            <div className="smart_content">
              <ul className="smart-list">
                {smartEng.items.map((item, i) => (
                  <li
                    key={i}
                    className="list_item"
                    ref={(el) => {
                      if (el) listRef.current[i] = el;
                    }}
                  >
                    <span className="list_counter"></span>
                    <div className="list_content">
                      <h4 className="card_heading">{item.title}</h4>
                      <p>{item.description}</p>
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
