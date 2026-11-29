
import "./MobileMenu.scss";
import { Grip, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";

import Clock from "../Clock/Clock";
import projects from "../../../data/projects.json";

const MobileMenu = () => {
    const [isActive, setIsActive] = useState(false);
    const location = useLocation();

    const navLinks = [
        { label: "Home", href: "/" },
        { label: "Work", href: "/projects" },
        { label: "About", href: "/about" },
        { label: "Playground", href: "/playground" },
    ];

    const getPageName = () => {
        const path = location.pathname.replace(/\/+$/, "") || "/";

        if (path === "/") return "Home";
        if (path === "/projects") return "Work";
        if (path === "/about") return "About";
        if (path === "/playground") return "Playground";

        if (path.startsWith("/projects/")) {
            const projectId = path.split("/").pop();

            const project = projects.find(
                (item) => String(item.id) === projectId
            );

            return project?.title ?? "Work";
        }

        return "Menu";
    };

    // Close menu whenever the route changes
    useEffect(() => {
        setIsActive(false);
    }, [location.pathname]);

    const toggleMenu = () => {
        setIsActive((prev) => !prev);
    };

    const closeMenu = () => {
        setIsActive(false);
    };

    return (
        <nav
            className={`mob-navbar ${isActive ? "active" : ""}`}
            aria-label="Mobile navigation"
        >
            {/* Expandable menu */}
            <div
                className="mob-navbar__wrapper"
                aria-hidden={!isActive}
                inert={!isActive}
            >
                <div className="mob-navbar__content">
                    <div className="mob-menu">
                        {navLinks.map((link, index) => (
                            <li
                                key={link.label}
                                style={{
                                    "--item-index": index,
                                }}
                                className="mon-menu__list"
                            >
                                <Link
                                    to={link.href}
                                    className="mob-menu__item"
                                    tabIndex={isActive ? 0 : -1}
                                    onClick={closeMenu}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom navigation bar */}
            <div className="mob-navbar__container">
                <button
                    type="button"
                    className="mob-navbar__toggle"
                    aria-expanded={isActive}
                    aria-label={
                        isActive ? "Close navigation" : "Open navigation"
                    }
                    onClick={toggleMenu}
                >
                    <div className="mob-navbar__icon">
                        {isActive ? <X /> : <Grip />}
                    </div>
                    <div className="mob-navbar__toggle-label">
                        {isActive ? "Close" : getPageName()}
                    </div>
                </button>
                <Clock />
            </div>
        </nav>
    );
};

export default MobileMenu;
