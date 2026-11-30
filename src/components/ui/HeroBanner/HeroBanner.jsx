
import Clock from "../Clock/Clock";
import "./HeroBanner.scss";

const HeroBanner = ({ heroContent }) => {
    return (
        <section className="hero-banner">
            <div className="container-fluid">
                <div className="hero-banner__container">
                    <div className="hero-banner__caption">
                        <div className="status-indicator">
                            <div className="status-indicator__bullet">
                                <div className="dot"></div>
                            </div>
                            {heroContent?.availability}
                        </div>

                        <h1 className="hero-banner__title">
                            {heroContent?.headline?.map((line, index) => (
                                <span key={`${index}_${line}`}>
                                    {line}
                                </span>
                            ))}
                        </h1>
                    </div>

                    <div className="hero-banner__content">
                        <p>{heroContent?.description}</p>
                    </div>
                </div>
            </div>

            <div className="hero-bottom">
                <div className="container-fluid">
                    <div className="hero-bottom__container">
                        <div className="location">
                            {heroContent?.location}
                        </div>

                        <div className="clock">
                            <Clock />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroBanner;
