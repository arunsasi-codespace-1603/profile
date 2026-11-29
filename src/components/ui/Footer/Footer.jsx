import { Link } from "react-router";
import "./Footer.scss";

const Footer = () => {
    const date = new Date();
    const year = date.getFullYear();

    return (
        <footer className="footer-block">
            <div className="container-fluid">
                <div className="footer-block__container">
                    <div className="footer-block__column-left">
                        <h2 className="footer-block__title">
                            Let's build something together.
                            <div className="d-bloxk">
                                just say hello
                            </div>
                        </h2>

                        <a
                            href="mailto:hello@example.com"
                            className="hover-link-active button-start-project">
                            Start the project
                        </a>
                    </div>

                    <div className="footer-block__column-right">
                        <div className="socila-media">
                            <div className="social-media__title">
                                [ Stay connected ]
                            </div>
                            <div className="social-media__link">
                                <Link to="/"
                                    className="hover-link">
                                    Github
                                </Link>
                            </div>
                            <div className="social-media__link">
                                <Link to="/"
                                    className="hover-link">
                                    Behance
                                </Link>
                            </div>
                            <div className="social-media__link">
                                <Link to="/"
                                    className="hover-link">
                                    Dribble
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="copy-right">
                <div className="container-fluid">
                    <div className="copy-right__container">
                        &copy; {year} Arun Sasi
                    </div>
                </div>
            </div>
        </footer>
    );
};
export default Footer;