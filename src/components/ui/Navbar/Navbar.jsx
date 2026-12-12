
import "./Navbar.scss";

import { useEffect, useState } from "react";
import { Grip, X } from "lucide-react";
import { Link } from "react-router";

import {
    fetchMenus,
    fetchProjects,
} from "../../../services/api";

import { ReactComponent as ArunSasiLogo } from "../../../assets/logo/arun-sasi-rounded.svg";

const MOBILE_BREAKPOINT = 992;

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

    // Close the mobile menu explicitly.
    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev);
    };

    // Reset menu state when moving to desktop layout.
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= MOBILE_BREAKPOINT) {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    // Close the menu when Escape is pressed.
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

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
                        aria-controls="navbar-menu"
                    >
                        {isMenuOpen ? <X /> : <Grip />}
                    </button>

                    <Link
                        to="/"
                        className="navbar__logo"
                        onClick={closeMenu}
                    >
                        <ArunSasiLogo />
                    </Link>

                    <div
                        className="navbar__wrapper"
                        id="navbar-menu"
                    >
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
                                            onClick={closeMenu}
                                        >
                                            {menu.label}
                                        </a>
                                    ) : (
                                        <Link
                                            to={menu.path}
                                            className="hover-link menu-list__link"
                                            onClick={closeMenu}
                                        >
                                            {menu.label}

                                            {menu.slug === "works" && (
                                                <span className="menu-list__count">
                                                    ({String(projectCount).padStart(2, "0")})
                                                </span>
                                            )}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <a
                        href="mailto:arunsasi8810@gmail.com.com"
                        className={`hover-link button-nav-connect ${isMenuOpen ? "hide" : ""
                            }`}
                        onClick={closeMenu}
                    >
                        Connect
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
