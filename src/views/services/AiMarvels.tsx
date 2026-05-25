import { Build, Layout, ModernEnterprises, ServiceText } from '../../component'
import "./Services.css"
import { Innerbanner } from '../../component'
import { cloudServices } from "../../utils/data";
// import { faqData } from "../../utils/data";  
import { cloudBanner } from '../../utils/images';
const AiMarvels = () => {
  return (
    <Layout>
        <Innerbanner
          headText="Expertise"
          descriptionText="Power Your Digital Transformation"
          headColouredText="cloud services"
          innerImg={cloudBanner}
        />
        <ServiceText
          titleBold="Alcyone Technologies"
          text1="We simplify complex IT challenges through enterprise-grade cloud solutions that drive real business growth."
          text2="From infrastructure to intelligence, our secure and scalable cloud ecosystem helps organizations innovate, modernize, and stay ahead in a connected world."
          text3=''
          text4=''
        />      
        {/* <ModernEnterprises /> */}
        <ModernEnterprises 
          titleBold="Smart Cloud Solutions for Modern Enterprises" 
          titleText="We provide complete, results-driven cloud services designed to power modern and future-ready enterprises." 
          services={cloudServices} />
        <Build
            heading="Let’s build your digital future"
            subText="Powered by cloud, driven by strategy."
            buttonText="get started"
            buttonLink="#"
          />
    </Layout>
  )
}

export default AiMarvels