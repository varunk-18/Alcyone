import { Build, Business, Counter, Faq, Innerbanner, Layout, ModernEnterprises, ProblemSolution, ServiceText, SmartEng, Specialize } from "../../component"
import { countersDataEnterprise, DataEnterpriseServices, EnterprisebusinessData, EnterprisesmartEngData, faqDataEnterprise, problemSolutionDataEnterprise, SpecializeServicesEnterprise } from "../../utils/data"
import { cloudBanner } from "../../utils/images"
import "./Services.css"
const EnterprisePlatform = () => {
  return (
    <Layout>
        <Innerbanner
          headText="Enterprise"
          headColouredText="Platform Services"
          descriptionText="Enterprise Platform Services Designed for Engineering Excellence."          
          innerImg={cloudBanner}
        />
        <ServiceText
          titleBold="Alcyone Technologies"
          text1="we deliver Enterprise Platform Services that help organizations modernize applications, strengthen platform engineering, and streamline enterprise integration. Our solutions reduce complexity, improve performance, and support scalable digital operations."
          text2="From enterprise application services and cloud-native platform engineering to API-led integration, we help businesses build resilient platforms that evolve with changing technology and business needs."
          text3=""
          text4=""
        /> 
        <ModernEnterprises
          titleBold="Strategic Enterprise Platforms for Digital-First Organizations" 
          titleText="We deliver integrated, results-driven enterprise platform services that help organizations streamline operations, improve visibility, and scale digital capabilities with confidence." 
          services={DataEnterpriseServices} />
          <Build
          heading="SMART ENTERPRISE PLATFORMS, BUILT TO SCALE"
          subText="Powered by integrated technologies, driven by business growth."
          buttonText="get started"
          buttonLink="/contact"
        />
        <Specialize
          titleBold="CORE EMBEDDED EXPERTISE THAT POWERS NEXT-GEN DEVICES " 
          titleText="Our engineers build robust embedded hardware and firmware systems, ensuring your devices achieve reliable performance, secure communication, and seamless scalability." 
          services={SpecializeServicesEnterprise} />
        <ProblemSolution problemSolutionData={problemSolutionDataEnterprise} />
        <SmartEng smartEng={EnterprisesmartEngData} />
        <Business businessData={EnterprisebusinessData}/>
        <Counter counterData={countersDataEnterprise} />
        <Faq title="FAQ" faqs={faqDataEnterprise} />
    </Layout>
  )
}

export default EnterprisePlatform