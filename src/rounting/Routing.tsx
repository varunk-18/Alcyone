import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import { About, AiMlServices, Blog, BlogDetails, CloudServices, Contact, DigitalSoftware, EmbeddedSoftware, Home, ItOpreation, PrivacyPolicy } from "../views";
import AiMarvels from "../views/services/AiMarvels";
import { DataAnalytics, EnterprisePlatform } from "../views/services";
import AboutGallery from "../views/about/AboutGallery";
import ScrollToTop from "../component/ScrollToTop";
import AboutCareer from "../views/about/AboutCareer";

const Routing = () => {
  return (
    <>
    <Router>
    <ScrollToTop />
        <Routes>
           <Route path="/" element={<Home />} />                    
           <Route path="/about" element={<About />} />
           <Route path="/gallery" element={<AboutGallery />} /> 
           <Route path="/career" element={<AboutCareer />} />  
           <Route path="/contact" element={<Contact />} />
           <Route path="/blogs" element={<Blog />} />
           <Route path="/blog/:slug" element={<BlogDetails />} />
           <Route path="/privacy-policy" element={<PrivacyPolicy />} />
           <Route path="/Cloud-Services" element={<CloudServices />} />
           <Route path="/custom-ai-ml-automation" element={<AiMlServices />} />
           <Route path="/embedded-software-development" element={<EmbeddedSoftware />} />
           <Route path="/ai-marvels" element={<AiMarvels />} />
           <Route path="/it-operations-management" element={<ItOpreation />} />
           <Route path="/digital-software-solutions" element={<DigitalSoftware />} />
           <Route path="/data-analytics-business-intelligence" element={<DataAnalytics />} />
           <Route path="/enterprise-platform-engineering-services" element={<EnterprisePlatform />} />
        </Routes>
    </Router>
    </>
  )
}
export default Routing