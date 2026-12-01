
import "./Footer.scss";

import { useEffect, useState } from "react";
import { fetchFooterContent, fetchSocialMedia } from "../../../services/api";

const Footer = () => {
    const year = new Date().getFullYear();

    const [social, setSocial] = useState([]);
    const [footerData, setFooterData] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const loadFooterContent = async () => {
            try {
                const [footerContent, socialMedia] = await Promise.all([
                    fetchFooterContent(),
                    fetchSocialMedia(),
                ]);

                if (isMounted) {
                    setFooterData(footerContent);
                    setSocial(
                        Array.isArray(socialMedia) ? socialMedia : []
                    );
                }
            } catch (error) {
                console.error("Failed to fetch footer content:", error);
            }
        };

        loadFooterContent();

        return () => {
            isMounted = false;
        };
    }, []);

    const contactEmail =
        footerData?.contact?.email || "arunsasi8810@gmail.com";

    const socialLinks = Array.isArray(social)
        ? social
        : social?.socials || [];

    return (
        <footer className="footer-block">
            <div className="container-fluid">
                <div className="footer-block__container">
                    <div className="footer-block__column-left">
                        <h2 className="footer-block__title">
                            {footerData?.contact?.title ||
                                "Let's build something together."}

                            <div className="d-block">
                                {footerData?.contact?.subtitle ||
                                    "just say hello"}
                            </div>
                        </h2>

                        <a
                            href={`mailto:${contactEmail}`}
                            className="hover-link-active button-start-project"
                        >
                            {footerData?.contact?.linkText ||
                                "Start the project"}
                        </a>
                    </div>

                    <div className="footer-block__column-right">
                        <div className="social-media">
                            <div className="social-media__title">
                                [ Stay connected ]
                            </div>

                            {socialLinks.map((item, index) => (
                                <div
                                    className="social-media__link"
                                    key={item.id || item.name || index}
                                >
                                    <a
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover-link"
                                    >
                                        {item.name}
                                    </a>
                                </div>
                            ))}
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
