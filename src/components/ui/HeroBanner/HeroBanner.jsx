import Clock from "../Clock/Clock";
import "./HeroBanner.scss";

const HeroBanner = () => {
    return (

        <section className="hero-banner">
            <div className="container-fluid">
                <div className="hero-banner__container">
                    <div className="hero-banner__caption">

                        <div className="status-indicator">
                            <div className="status-indicator__bullet">
                                <div className="dot"></div>
                            </div>
                            Open to opportunities
                        </div>

                        <h1 className="hero-banner__title">
                            Frontend developer
                        </h1>
                    </div>
                    <div className="hero-banner__content">
                        <p> Design. Develop. Deploy. </p>
                        <p>
                            I create visual identities, design responsive websites, build interactive UI experiences, develop web applications, and turn ideas into digital products.
                        </p>
                    </div>
                </div>
            </div>


            <div className="hero-bottom">
                <div className="container-fluid">
                    <div className="hero-bottom__container">
                        <div className="location">
                            Based in India [Kerala]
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