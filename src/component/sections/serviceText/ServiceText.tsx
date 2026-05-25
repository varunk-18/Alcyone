import "./ServiceText.css"

type ServiceTextProps = {
  titleBold: string;
  text1: string;
  text2: string;
  text3: string;
  text4: string;
};
const ServiceText = ({ titleBold, text1, text2, text3, text4 }: ServiceTextProps) => {
  return (
    <section className='service_textbox p-0'>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="textBox_content" >
              <div data-aos="fade-up">
                <p>At <span className='bold_text'>{titleBold}</span>, {text1}</p>
                <p>{text2}</p>
                {text3 && <p>{text3}</p>}
                {text4 && <p>{text4}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceText;