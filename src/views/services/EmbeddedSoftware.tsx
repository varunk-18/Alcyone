import { Build, Business, Counter, Faq, Innerbanner, Layout, ModernEnterprises, ProblemSolution, ServiceText, SmartEng, Specialize} from "../../component"
import { countersDataEmbeded, EmbededbusinessData, EmbededServices, EmbededsmartEngData, faqEmbededData, problemSolutionDataEmbeded, SpecializeServicesEmbeded } from "../../utils/data"
import { embededBanner } from "../../utils/images"
import "./Services.css"

const EmbeddedSoftware = () => {
  return (
    <Layout>
      <Innerbanner
        headText="Embedded Software"
        descriptionText="Future-Ready Embedded Intelligence- Built to Scale, Built to Last."
        headColouredText="Development Services"
        innerImg={embededBanner}
      />
      <ServiceText
        titleBold="Alcyone Technologies"
        text1=" we develop embedded software that powers the electronics of tomorrow- from connected IoT products to safety-critical industrial devices.Our expertise spans PCB architecture, real-time firmware development, and secure IoT integration, ensuring your products run efficiently, communicate intelligently, and scale reliably in real-world environments."
        text2="Let’s design embedded intelligence that delivers speed, durability, and long-term performance. "
        text3=""
        text4=""
      />
      <ModernEnterprises
          titleBold="Embedded Software Solutions That Deliver Real Results " 
          titleText="We deliver embedded software and IoT-powered systems engineered to make your devices reliable, scalable, and ready for real-world performance." 
          services={EmbededServices} />
        <Build
          heading="ENGINEER NEXT-GEN EMBEDDED PERFORMANCE"
          subText="Reduce failures, boost uptime, innovate with confidence. "
          buttonText="get started"
          buttonLink="/contact"
        />
        <Specialize
          titleBold="CORE EMBEDDED EXPERTISE THAT POWERS NEXT-GEN DEVICES " 
          titleText="Our engineers build robust embedded hardware and firmware systems, ensuring your devices achieve reliable performance, secure communication, and seamless scalability." 
          services={SpecializeServicesEmbeded} />
          <ProblemSolution problemSolutionData={problemSolutionDataEmbeded} />
          <SmartEng smartEng={EmbededsmartEngData} />
          <Business businessData={EmbededbusinessData}/>
          <Counter counterData={countersDataEmbeded} />
          <Faq title="FAQ" faqs={faqEmbededData} />
    </Layout>
  )
}

export default EmbeddedSoftware