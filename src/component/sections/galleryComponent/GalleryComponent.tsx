import "./GalleryComponent.css"
import { globalDiariesImages, lifeAtAlcyoneImages } from "../../../utils/data";

const GalleryComponent = () => {
const renderGalleryItems = (images: string[], galleryType: string) => {
    return images.map((image, index) => (
        <li key={`${galleryType}-${index}`} className='gallery_item'>
            <a href={image} className='gallery_img' data-fancybox="gallery">
                <img src={image} className='img-fluid img_cover' alt="" />
            </a>
        </li>
    ));
};

    return (
        <section className='gallery'>
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="gallery_content" >
                            <ul className="nav nav-tabs" data-aos="fade-up">
                                <li className="nav-item">
                                    <a className="nav-link active" data-bs-toggle="tab" href="#tab_1">Global Diaries</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" data-bs-toggle="tab" href="#tab_2">Life at Alcyone</a>
                                </li>
                            </ul>
                            <div className="tab-content" data-aos="fade-up">
                                <div className="tab-pane active" id="tab_1">
                                    <div className='gallery_tabcontent'>
                                        <ul className='gallery_list'>
                                            {renderGalleryItems(globalDiariesImages, 'global')}
                                        </ul>
                                    </div>
                                </div>
                                <div className="tab-pane fade" id="tab_2">
                                    <div className='gallery_tabcontent'>
                                        <ul className='gallery_list'>
                                            {renderGalleryItems(lifeAtAlcyoneImages, 'culture')}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default GalleryComponent
