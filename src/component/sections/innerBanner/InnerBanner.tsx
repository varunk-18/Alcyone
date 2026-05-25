
import "./InnerBanner.css";

interface Props {
  headText: string;
  descriptionText: string;
  headColouredText: string;
  innerImg: string;
}

const Innerbanner: React.FC<Props> = ({ headText, descriptionText, headColouredText, innerImg }) => {
  return (
    <section
      className="innnerBanner"
      style={{ backgroundImage: `url(${innerImg})` }}
    >
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="hero_content" data-aos="fade-up">
              <h1 className="main_heading">
                {headText} <span className="gradient_text">{headColouredText}</span>
              </h1>
              <p>{descriptionText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Innerbanner; 