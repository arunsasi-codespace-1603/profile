
import { useEffect, useState } from "react";
import "./PreLoader.scss";

const PreLoader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        const startTime = Date.now();
        const duration = 2000;

        const interval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const value = Math.min(
                Math.round((elapsed / duration) * 100),
                100
            );

            setProgress(value);

            if (value >= 100) {
                clearInterval(interval);

                setTimeout(() => setFinished(true), 200);
                setTimeout(() => onComplete?.(), 1000);
            }
        }, 20);

        return () => clearInterval(interval);
    }, [onComplete]);

    useEffect(() => {
        document.body.classList.add("is-loading");

        return () => {
            document.body.classList.remove("is-loading");
        };
    }, []);
    return (
        <div
            className={`preloader ${finished ? "preloader--finished" : ""
                }`}
        >
            <div className="preloader__track">
                <div
                    className="preloader__progress"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="preloader__content">
                <p className="preloader__label">
                    PORTFOLIO — 2026
                </p>

                <div className="preloader__counter">
                    <div className="preloader__loading">
                        Loading...
                    </div>
                    <div>
                        <span>{String(progress).padStart(3, "0")}</span>
                        <span>%</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PreLoader;
