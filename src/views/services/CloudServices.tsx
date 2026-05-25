import { Build, Business, Faq, Layout, ModernEnterprises, ProblemSolution, ServiceText, SmartEng, Specialize } from '../../component'
import "./Services.css"
import { Counter, Innerbanner } from '../../component'
import { CloudbusinessData, cloudServices, CloudsmartEngData, countersDataCloud, problemSolutionDataCloud, SpecializeServicesCloud } from "../../utils/data";
import { faqCloudData } from "../../utils/data";  
import { cloudBanner } from '../../utils/images';
const CloudServices = () => {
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
          text3=""
          text4=""
        />      
        <ModernEnterprises 
          titleBold="Smart Cloud Solutions for Modern Enterprises" 
          titleText="We provide complete, results-driven cloud services designed to power modern and future-ready enterprises." 
          services={cloudServices} />
        <Build
            heading="Let’s build your digital future"
            subText="Powered by cloud, driven by strategy."
            buttonText="get started"
            buttonLink="/contact"
          />
        <Specialize
          titleBold="Cloud Platforms We Specialize In" 
          titleText="Our engineers are certified across all major platforms, ensuring your business gets a cloud that performs, scales, and delivers." 
          services={SpecializeServicesCloud} />
        <ProblemSolution problemSolutionData={problemSolutionDataCloud} />
        <SmartEng smartEng={CloudsmartEngData} />
        <Business businessData={CloudbusinessData} />
        <Counter counterData={countersDataCloud} />
        <Faq title="FAQ" faqs={faqCloudData} />
    </Layout>
  )
}

export default CloudServices