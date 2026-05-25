import "./Services.css"
import { Build, Business, Counter, Faq, Innerbanner, Layout, ModernEnterprises, ProblemSolution, ServiceText, SmartEng, Specialize } from '../../component'
import { cloudBanner } from "../../utils/images"
import { AnalyticsbusinessData, AnalyticsmartEngData, countersDataAnalytics, DataAnalyticsServices, faqDataAnalytics, problemSolutionDataAnalytics, SpecializeServicesAnalytics } from "../../utils/data"

const DataAnalytics = () => {
  return (
    <Layout>
        <Innerbanner
          headText="Data"
          headColouredText="Analytics Services"
          descriptionText="Data Analytics Services Designed for Intelligent Business Decisions"          
          innerImg={cloudBanner}
        />
        <ServiceText
          titleBold="Alcyone Technologies"
          text1="we deliver data analytics services that help enterprises transform raw information into actionable business insights. Our business intelligence solutions improve visibility, support data-driven decision making, and enable leaders to respond faster with confidence. "
          text2="From enterprise data analytics and predictive analytics services to real-time data analytics and cloud-ready platforms, we help organizations modernize analytics, simplify reporting, and scale insight across the business. "
          text3=""
          text4=""
        /> 
        <ModernEnterprises
          titleBold="Enterprise Data Analytics That Power Smarter Decisions" 
          titleText="Our data analytics services help enterprises turn complex data into meaningful insight that supports smarter decisions and sustainable business growth. " 
          services={DataAnalyticsServices} />
          <Build
          heading="LET’S BUILD INTELLIGENT DATA FOUNDATIONS"
          subText="Powered by analytics, designed for growth."
          buttonText="get started"
          buttonLink="/contact"
        />
        <Specialize
          titleBold="DATA ANALYTICS PLATFORMS WE SPECIALIZE IN" 
          titleText="Helping enterprises turn data into insight using modern, scalable analytics platforms trusted across industries." 
          services={SpecializeServicesAnalytics} />
        <ProblemSolution problemSolutionData={problemSolutionDataAnalytics} />
        <SmartEng smartEng={AnalyticsmartEngData} />
        <Business businessData={AnalyticsbusinessData}/>
        <Counter counterData={countersDataAnalytics} />
        <Faq title="FAQ" faqs={faqDataAnalytics} />
    </Layout>
  )
}
export default DataAnalytics