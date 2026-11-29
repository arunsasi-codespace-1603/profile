import { BrowserRouter, Route, Routes } from "react-router";

import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import ProjectInfo from "../pages/ProjectInfo/ProjectInfo";
import Projects from "../pages/Projects/Projects";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/project/:projectId" element={<ProjectInfo />} />
                <Route path="*" element={<Home />} />
            </Routes>
        </BrowserRouter>
    )
}
export default AppRoutes;