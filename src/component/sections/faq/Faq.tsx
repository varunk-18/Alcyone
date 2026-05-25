import "./Faq.css"

type FaqItem = {
  question: string;
  answer: string;
};
type FaqProps = {
  title?: string;            
  faqs: FaqItem[];           
};
const Faq = ({ title = "Faq's", faqs }: FaqProps) => {
    return (
        <section className="faq">
            <div className="container">
                <div className="row justify-content-center">
                <div className="col-12 col-lg-10 col-xl-9 col-xxl-7" >

                    <div className="title_box text-center" data-aos="fade-up">
                    <h2 className="section_title">
                        {title}<span className="lower_text">s</span>
                    </h2>
                    </div>

                    <div className="accordion csmt_accordition" id="accordionExample" data-aos="fade-up">

                    {faqs.map((item, index) => {
                        const collapseId = `collapse-${index}`;
                        const isFirst = index === 0;

                        return (
                        <div className="accordion-item" key={index}>
                            <h2 className="accordion-header">
                            <button
                                className={`accordion-button ${!isFirst ? "collapsed" : ""}`}
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target={`#${collapseId}`}
                                aria-expanded={isFirst}
                                aria-controls={collapseId}
                            >
                                {item.question}
                            </button>
                            </h2>

                            <div
                            id={collapseId}
                            className={`accordion-collapse collapse ${isFirst ? "show" : ""}`}
                            data-bs-parent="#accordionExample"
                            >
                            <div className="accordion-body">
                                <p>{item.answer}</p>
                            </div>
                            </div>
                        </div>
                        );
                    })}

                    </div>

                </div>
                </div>
            </div>
        </section>
    )
}

export default Faq