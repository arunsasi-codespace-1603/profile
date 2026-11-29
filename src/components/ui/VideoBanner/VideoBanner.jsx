import "./VideoBanner.scss";

const VideoBanner = () => {
    return (
        <video
            playsInline
            muted
            autoPlay
            controls={false}
            poster="https://dummyimage.com/1920x1080/000/fff"
            className="video-banner">
            <source src="/sample-video.mp4" type="video/mp4" />
        </video>
    )
}
export default VideoBanner;