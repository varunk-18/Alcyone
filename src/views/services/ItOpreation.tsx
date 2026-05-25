import { Build, Business, Counter, Faq, Innerbanner, Layout, ModernEnterprises, ProblemSolution, ServiceText, SmartEng, Specialize } from "../../component"
import { countersDataItOpreation, faqItopreationData, ItOpreationbusinessData, ItOpreationServices, ItOpreationsmartEngData, problemSolutionDataItOpreation, SpecializeServicesItOpreation } from "../../utils/data"
import { itOpreationBanner } from "../../utils/images"
import "./Services.css"

const ItOpreation = () => {
  return (
    <Layout>
        <Innerbanner
          headText="IT"
          descriptionText="Digital-First IT Operations- Built to Streamline, Built to Deliver."
          headColouredText="Operations Management "
          innerImg={itOpreationBanner}
        />
        <ServiceText
          titleBold="Alcyone Technologies"
          text1="we modernize the way enterprises run IT. 
We deliver intelligent IT operations management solutions and comprehensive enterprise IT services that simplify complexity, improve system performance, and enhance visibility across your digital infrastructure."
          text2="From IT workflow automation to infrastructure monitoring to secure IT service delivery, our digital enterprise services help you eliminate downtime, improve efficiency, and scale confidently. "
          text3="Let's build an IT ecosystem that's faster, smarter, and engineered for long-term reliability."
          text4=""
        />
        <ModernEnterprises
          titleBold="ADVANCED IT OPERATIONS SERVICES FOR MODERN ENTERPRISES" 
          titleText="We deliver intelligent, scalable IT operations designed to keep your business efficient, secure, and ready for continuous growth." 
          services={ItOpreationServices} />
          <Build
            heading="LET’S MAKE YOUR IT RUN LIKE CLOCKWORK"
            subText="Always-on, always-secure, always-efficient."
            buttonText="get started"
            buttonLink="#"
          />
          <Specialize
          titleBold="IT OPERATIONS CAPABILITIES WE SPECIALIZE IN" 
          titleText="Enabling resilient, efficient, and intelligent IT environments that keep your business secure, stable, and future-ready." 
          services={SpecializeServicesItOpreation} />
          <ProblemSolution problemSolutionData={problemSolutionDataItOpreation} />
          <SmartEng smartEng={ItOpreationsmartEngData} />
          <Business businessData={ItOpreationbusinessData}/>
          <Counter counterData={countersDataItOpreation} />
          <Faq title="FAQ" faqs={faqItopreationData} />
    </Layout>
  )
}

export default ItOpreation