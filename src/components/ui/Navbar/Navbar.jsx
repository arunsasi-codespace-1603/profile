import "./Navbar.scss";
import { Grip, X } from "lucide-react";
import menus from "../../../data/menu.json";

import { Link } from "react-router";
import { useState } from "react";
const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuToggler = () => {
        setIsMenuOpen((prev) => !prev);
    };

    return (
        <nav className={`navbar ${isMenuOpen ? "navbar--open" : ""}`}>
            <div className="container-fluid">
                <div className="navbar__container">

                    <button
                        type="button"
                        className="btn button-menu-toggler"
                        onClick={menuToggler}>
                        {isMenuOpen ? <X /> : <Grip />}
                    </button>
                    <a href="/" className="navbar__logo">
                        Arun Sasi
                    </a>

                    <div className="navbar__wrapper">
                        <div className="menu-list">
                            {menus.map((menu) => (
                                <div
                                    key={menu.id}
                                    className="menu-list__item">
                                    <Link
                                        to={menu.path}
                                        className="hover-link menu-list__link">
                                        {menu.label}
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={`hover-link button-nav-connect ${isMenuOpen ? "hide" : ""}`}>
                        Let's Connect
                    </div>

                </div>
            </div>
        </nav>
    );
};
export default Navbar;