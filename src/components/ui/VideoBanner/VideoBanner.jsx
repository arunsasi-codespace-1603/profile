import "./VideoBanner.scss";

const VideoBanner = () => {
    return (
        <video
            playsInline
            muted
            autoPlay={true}
            controls={false}
            loop={true}
            poster="https://dummyimage.com/1920x1080/000/fff"
            className="video-banner">
            <source
                src="https://res.cloudinary.com/c81dqgyl/video/upload/v1796047749/herobannermp4.mp4" type="video/mp4" />
        </video>
    )
}
export default VideoBanner;