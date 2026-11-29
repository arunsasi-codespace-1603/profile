import "./Home.scss";
// Core react
import { Link } from "react-router";
// Data
import projects from "../../data/projects.json";
// Component Binding
import Navbar from "../../components/ui/Navbar/Navbar";
import HeroBanner from "../../components/ui/HeroBanner/HeroBanner";
import VideoBanner from "../../components/ui/VideoBanner/VideoBanner";
import ProjectCard from "../../components/ui/ProjectCard/ProjectCard";
import Footer from "../../components/ui/Footer/Footer";


const Home = () => {
    const latestProjects = [...projects]
        .sort((a, b) => Number(b.year) - Number(a.year))
        .slice(0, 2);
    return (
        <div className="page-wrapper">
            <Navbar />
            <main>
                <HeroBanner />
                <VideoBanner />
                <section className="section-content section-projects">
                    <div className="container-fluid">
                        <div className="section-content__container">
                            <div className="section-content__group">
                                <h3 className="section-content__title">
                                    Selected works/
                                </h3>

                                <div className="section-content__cta">
                                    <Link to="/"
                                        className="btn btn--primary button-all-projects">
                                        See all projects
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="project-list">
                        <div className="container-fluid">
                            <div className="row">
                                {latestProjects.map((project, index) => (
                                    <div key={project.id}
                                        className="project-list__column">
                                        <ProjectCard project={project} index={index + 1} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </section >
            </main>

            <Footer />


        </div>
    );
};
export default Home;