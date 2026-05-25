import './Services.css'
import { Build, Business, Counter, Faq, Innerbanner, Layout, ModernEnterprises, ProblemSolution, ServiceText, SmartEng, Specialize } from '../../component'
import { cloudBanner } from '../../utils/images'
import { AimlbusinessData, AimlServices, AimlsmartEngData, countersDataAiml, faqAiData, problemSolutionDataAiml, SpecializeServicesAiml} from '../../utils/data'

const aimlServices = () => {
  return (
    <Layout>
        <Innerbanner
          headText="Custom"
          descriptionText="Tailored for Scalable Business Automation"
          headColouredText="AI ML Solutions"
          innerImg={cloudBanner}
        />
        <ServiceText
          titleBold="Alcyone Technologies"
          text1="we deliver Custom AI ML Solutions that turn everyday business tasks into intelligent automated systems."
          text2="We help teams work faster, make smarter decisions, and scale with less effort."
          text3="Our automation services are simple to adopt, easy to trust, and built to transform how your business operates and grows. "
          text4="Let’s build the smarter version of your business, starting today. "
        /> 
        <ModernEnterprises
          titleBold="SMART AI ML SOLUTIONS FOR MODERN BUSINESSES " 
          titleText="We deliver intelligent automation and AI-powered solutions designed to make your business faster, smarter, and scalable for the future. " 
          services={AimlServices} />
        <Build
          heading="UNLOCK THE POWER OF AI FOR YOUR ENTERPRISE"
          subText="Work smarter, innovate faster, grow confidently."
          buttonText="get started"
          buttonLink="/contact"
        />
        <Specialize
          titleBold="NEXT-GEN AI CAPABILITIES WE SPECIALIZE IN" 
          titleText="Our experts build intelligent systems across the full AI ecosystem, ensuring your business gets automation, accuracy, and insight that meet your needs." 
          services={SpecializeServicesAiml} />
        <ProblemSolution problemSolutionData={problemSolutionDataAiml} />
        <SmartEng smartEng={AimlsmartEngData} />
        <Business businessData={AimlbusinessData}/>
        <Counter counterData={countersDataAiml} />
        <Faq title="FAQ" faqs={faqAiData} />
    </Layout>
  )
}

export default aimlServices