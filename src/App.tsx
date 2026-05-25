import Routing from "./rounting"
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import AOS from 'aos';
import "aos/dist/aos.css";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1500,
      once: false,
      offset: 100,
      disable: function () {
        return window.innerWidth < 991;
      }
    });
  }, []);

  return (
    <>
      {/* <SmoothScrollWrapper> */}
        <Routing />
      {/* </SmoothScrollWrapper> */}
      
    </>
  );
}

export default App;
