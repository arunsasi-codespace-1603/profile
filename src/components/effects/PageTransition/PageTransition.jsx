
import { useEffect, useRef, useState } from "react";
import { useLocation, Routes } from "react-router";
import "./PageTransition.scss";

const PageTransition = ({ children }) => {
    const location = useLocation();

    const [displayLocation, setDisplayLocation] = useState(location);
    const [phase, setPhase] = useState("initial");

    const currentLocation = useRef(location);

    useEffect(() => {
        if (
            location.pathname !== currentLocation.current.pathname ||
            location.search !== currentLocation.current.search ||
            location.hash !== currentLocation.current.hash
        ) {
            currentLocation.current = location;
            setPhase("cover");
        }
    }, [location]);

    const handleAnimationEnd = (event) => {
        if (event.target !== event.currentTarget) return;

        if (phase === "initial" || phase === "reveal") {
            setPhase("idle");
            return;
        }

        if (phase === "cover") {
            // Update the route while the overlay is fully black.
            setDisplayLocation(currentLocation.current);
            setPhase("reveal");
        }
    };

    return (
        <div className="page-transition">
            <div className="page-transition__content">
                <Routes location={displayLocation}>
                    {children.props.children}
                </Routes>
            </div>

            <div
                className={`page-transition__overlay page-transition__overlay--${phase}`}
                onAnimationEnd={handleAnimationEnd}
                aria-hidden="true"
            />
        </div>
    );
};

export default PageTransition;
