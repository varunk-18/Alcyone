import "./PageBanner.css"

interface Props {
  bannerText: string;
  descriptionText: string;
  bannerColouredText: string;
}
const PageBanner: React.FC<Props> = ({ bannerText, descriptionText, bannerColouredText}) => {
  return (
    <section className="pageBanner">
        <div className="container">
             <div className="row justify-content-center">
                 <div className="col-12 col-md-9 col-lg-8 col-xl-7 col-xxl-6">
                    <div className="pageBanner_text" data-aos="fade-up">
                        <h1 className="main_heading">{bannerText} <span className="gradient_text">{bannerColouredText}</span></h1>
                        <p>{descriptionText}</p>
                    </div>
                 </div>
             </div>
        </div>
    </section>
  )
}

export default PageBanner