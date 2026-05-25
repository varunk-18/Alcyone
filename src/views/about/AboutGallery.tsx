import { GalleryComponent, Innerbanner, Layout } from "../../component"
import { galleryBanner } from "../../utils/images"
import "./About.css"

const AboutGallery = () => {
  return (
     <Layout>
      <Innerbanner
        headText="Aesthetic Frames of "
        headColouredText="Innovation"
        descriptionText="A glimpse into our people, culture, and global journey."        
        innerImg={galleryBanner}
      />
      <GalleryComponent />     
    </Layout>
  )
}

export default AboutGallery