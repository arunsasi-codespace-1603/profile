
import "./Navbar.scss";

import { useEffect, useState } from "react";
import { Grip, X } from "lucide-react";
import { Link } from "react-router";

import {
    fetchMenus,
    fetchProjects,
} from "../../../services/api";
import { ReactComponent as ArunSasiLogo } from "../../../assets/logo/arun-sasi-rounded.svg";
const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [menus, setMenus] = useState([]);
    const [projectCount, setProjectCount] = useState(0);

    useEffect(() => {
        const loadNavbarData = async () => {
            try {
                const [menuData, projectData] = await Promise.all([
                    fetchMenus(),
                    fetchProjects(),
                ]);

                setMenus(menuData);
                setProjectCount(projectData.length);
            } catch (error) {
                console.error("Error fetching navbar data:", error);
            }
        };

        loadNavbarData();
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev);
    };

    return (
        <nav className={`navbar ${isMenuOpen ? "navbar--open" : ""}`}>
            <div className="container-fluid">
                <div className="navbar__container">
                    <button
                        type="button"
                        className="btn button-menu-toggler"
                        onClick={toggleMenu}
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X /> : <Grip />}
                    </button>

                    <Link to="/" className="navbar__logo">
                        <ArunSasiLogo />
                    </Link>

                    <div className="navbar__wrapper">
                        <div className="menu-list">
                            {menus.map((menu) => (
                                <div
                                    key={menu.id}
                                    className="menu-list__item"
                                >
                                    {menu.slug === "play-ground" ? (
                                        <a
                                            href={menu.path}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover-link menu-list__link"
                                            onClick={() => setIsMenuOpen((prev) => !prev)}
                                        >
                                            {menu.label}
                                        </a>
                                    ) : (
                                        <Link
                                            to={menu.path}
                                            className="hover-link menu-list__link"
                                            onClick={() => setIsMenuOpen((prev) => !prev)}
                                        >
                                            {menu.label}

                                            {menu.slug === "works" && (
                                                <span className="menu-list__count">
                                                    (
                                                    {String(projectCount).padStart(2, "0")}
                                                    )
                                                </span>
                                            )}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <a
                        href="mailto:your-email@example.com"
                        className={`hover-link button-nav-connect ${isMenuOpen ? "hide" : ""
                            }`}
                    >
                        Let's Connect
                    </a>
                </div>
            </div>
        </nav >
    );
};

export default Navbar;
