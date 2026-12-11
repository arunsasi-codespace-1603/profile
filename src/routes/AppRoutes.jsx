
import { BrowserRouter, Route, Routes } from "react-router";

import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import ProjectInfo from "../pages/ProjectInfo/ProjectInfo";
import Projects from "../pages/Projects/Projects";
import ScrollToTop from "../components/functions/ScrollToTop/ScrollToTop";

import RoutePreloader from "../components/effects/PreLoader/RoutePreloader";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <RoutePreloader />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/works" element={<Projects />} />
                <Route
                    path="/project/:projectSlug"
                    element={<ProjectInfo />}
                />
                <Route path="*" element={<Home />} />
            </Routes>

        </BrowserRouter>
    );
};

export default AppRoutes;
