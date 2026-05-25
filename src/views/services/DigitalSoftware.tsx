import "./Services.css"
import { Build, Business, Counter, Faq, Innerbanner, Layout, ModernEnterprises, ProblemSolution, ServiceText, SmartEng, Specialize } from '../../component'
import { cloudBanner } from "../../utils/images"
import { countersDataDigitalSoftware, DigitalSoftwarebusinessData, DigitalSoftwareServices, DigitalSoftwaresmartEngData, faqDigitalSoftwareData, problemSolutionDataDigitalSoftware, SpecializeServicesDigitalSoftware } from "../../utils/data"

const DigitalSoftware = () => {
  return (
    <Layout>
      <Innerbanner
        headText="Digital"
        descriptionText="Modern Digital Software- Designed for Change, Built for Growth."
        headColouredText="Software Solutions"
        innerImg={cloudBanner}
      />
      <ServiceText
        titleBold="Alcyone Technologies"
        text1="we design digital software solutions that help businesses modernize operations and accelerate business transformation."
        text2="Our solutions simplify workflows, improve system performance, and support scalable growth across the enterprise."
        text3="Let’s build software that’s agile, efficient, and ready for modern business needs. "
        text4=""
      />
      <ModernEnterprises
        titleBold="Core Digital Capabilities for Modern Enterprises"
        titleText="We equip enterprises with intelligent digital capabilities designed for agility, performance, and long-term transformation."
        services={DigitalSoftwareServices} />
      <Build
        heading="LET’S BUILD SOFTWARE THAT DRIVES REAL CHANGE"
        subText="Designed for growth, powered by modern digital thinking."
        buttonText="get started"
        buttonLink="/contact"
      />
      <Specialize
          titleBold="Next-Gen Digital & Software Solutions for Enterprises" 
          titleText="Empowering enterprises with flexible digital solutions that improve efficiency, accelerate innovation, and drive long-term business value." 
          services={SpecializeServicesDigitalSoftware} />
      <ProblemSolution problemSolutionData={problemSolutionDataDigitalSoftware} />
      <SmartEng smartEng={DigitalSoftwaresmartEngData} />
      <Business businessData={DigitalSoftwarebusinessData}/>
      <Counter counterData={countersDataDigitalSoftware} />
      <Faq title="FAQ" faqs={faqDigitalSoftwareData} />
    </Layout>
  )
}

export default DigitalSoftware