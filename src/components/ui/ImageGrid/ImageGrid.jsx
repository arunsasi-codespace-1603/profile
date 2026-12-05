import { fetchTravelMedia } from "../../../services/api";
import "./ImageGrid.scss";

import { useEffect, useState } from "react";
const ImageGrid = () => {
    const [gallery, setGallery] = useState([]);
    useEffect(() => {
        const loadTravelImage = async () => {
            try {
                const data = await fetchTravelMedia();
                setGallery(data);
            } catch (error) {
                console.log("Failed to load:", error.message)
            }
        }
        loadTravelImage();
    }, []);
    return (
        <section className="section-content travel-gallery">
            <div className="container-fluid">
                <h4 className="section-content__title travel-gallery__title">
                    [ Beyond The Screen ]
                </h4>
                <div className="travel-gallery__content">
                    New places. Different perspectives. Endless inspiration.
                </div>
                <div className="row">
                    {gallery.map((item) => (
                        <div key={item.id}
                            className="travel-gallery__column">
                            <div className="travel-gallery__image">
                                <img
                                    src={item.image}
                                    alt={item.alt}
                                    width={item.width}
                                    height={item.height}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
export default ImageGrid;