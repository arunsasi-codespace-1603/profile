import "./Projects.scss";

import Navbar from "../../components/ui/Navbar/Navbar";
import { useEffect, useState } from "react";
import { fetchProjects } from "../../services/api";
import ProjectCard from "../../components/ui/ProjectCard/ProjectCard";
import Footer from "../../components/ui/Footer/Footer";
const Projects = () => {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const data = await fetchProjects();
                setProjects(data)
            } catch (error) {
                console.log("failed to load:", error);
            }
        };
        loadProjects();
    }, []);
    console.log(projects);

    return (
        <div className="page-wrapper">
            <Navbar />

            <main>
                <section className="project-hero">
                    <div className="container-fluid">
                        <div className="project-hero__container">
                            <h1 className="project-hero__title">
                                Selected Works
                            </h1>
                        </div>
                        <div className="line-divider"></div>
                    </div>
                </section>

                <section className="all-projects">
                    <div className="container-fluid">
                        <div className="all-projects__container">
                            <div className="all-projects__year">
                                2026
                            </div>
                            <h5 className="all-projects__content">
                                Building standout digital products—
                                <br />
                                testing new ideas,
                                solving problems, and
                                making things work.
                            </h5>
                        </div>
                    </div>
                    <div className="project-list">
                        <div className="container-fluid">
                            <div className="row">
                                {projects.map((project, index) => (
                                    <div
                                        key={project.slug}
                                        className="project-list__column">
                                        <ProjectCard
                                            project={project}
                                            index={index + 1} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};
export default Projects;