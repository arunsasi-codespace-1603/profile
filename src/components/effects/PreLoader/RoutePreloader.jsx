import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import Preloader from "./PreLoader";

const RoutePreloader = () => {
    const location = useLocation();
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsLoading(true);
    }, [location.pathname]);

    return (
        isLoading && (
            <Preloader
                key={location.pathname}
                onComplete={() => setIsLoading(false)}
            />
        )
    );
};

export default RoutePreloader;