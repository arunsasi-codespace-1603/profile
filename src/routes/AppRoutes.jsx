
import { BrowserRouter, Route, Routes } from "react-router";

import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import ProjectInfo from "../pages/ProjectInfo/ProjectInfo";
import Projects from "../pages/Projects/Projects";
import ScrollToTop from "../components/functions/ScrollToTop/ScrollToTop";
import PageTransition from "../components/effects/PageTransition/PageTransition";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <ScrollToTop />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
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
