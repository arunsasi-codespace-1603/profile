import "./ProjectInfo.scss";

import { Link, useParams } from "react-router";
import projects from "../../data/projects.json";

import Navbar from "../../components/ui/Navbar/Navbar";
import FluidCanvas from "../../components/effects/FluidCanvas/FluidCanvas";
import NextProject from "../../components/ui/NextProject/NextProject";
import Footer from "../../components/ui/Footer/Footer";

const ProjectInfo = () => {
    const { projectId } = useParams();

    const project = projects.find(
        (item) => item.id === projectId
    );

    const currentProjectIndex = projects.findIndex((project) => project.id === projectId);
    const nextProject = projects[(currentProjectIndex + 1) % projects.length];
    console.log(nextProject)

    if (!project) {
        return (
            <main className="project-info project-info--not-found">
                <div className="container-fluid">
                    <h1>Project not found</h1>
                    <Link to="/projects">
                        Back to projects
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <div className="page-holder">
            <Navbar />
            <main className="project-info">
                <section
                    className="case-hero"
                    aria-labelledby="case-hero-title">
                    <div className="container-fluid">
                        <div className="case-hero__main">
                            <h1
                                id="case-hero-title"
                                className="case-hero__caption" >
                                {project.title}
                            </h1>

                            <p className="case-hero__text">
                                {project.company}
                            </p>
                        </div>
                    </div>

                    <div className="case-hero__image">
                        <FluidCanvas image={project.image} />
                    </div>
                </section>

                <section
                    className="project-brief"
                    aria-label="Project details">
                    <div className="container-fluid">
                        <div className="project-brief__container">
                            <div className="project-brief__about">
                                <div className="project-brief__title">
                                    [ The Project ]
                                </div>
                                <p>{project.shortDescription}</p>
                                <p>{project.fullDescription}</p>
                            </div>

                            <aside
                                className="project-brief__summary"
                                aria-label="Project summary"
                            >
                                <dl className="project-summary">
                                    <div className="project-summary__row">
                                        <dt className="project-summary__label">
                                            Built For
                                        </dt>
                                        <dd className="project-summary__value">
                                            {project.company}
                                        </dd>
                                    </div>

                                    <div className="project-summary__row">
                                        <dt className="project-summary__label">
                                            Year
                                        </dt>
                                        <dd className="project-summary__value">
                                            {project.year}
                                        </dd>
                                    </div>

                                    <div className="project-summary__row">
                                        <dt className="project-summary__label">
                                            Category
                                        </dt>
                                        <dd className="project-summary__value">
                                            {project.category}
                                        </dd>
                                    </div>

                                    <div className="project-summary__row">
                                        <dt className="project-summary__label">
                                            Tech stack
                                        </dt>
                                        <dd className="project-summary__value">
                                            <div className="project-summary__tag">
                                                {project.techStack.join(", ")}
                                            </div>
                                        </dd>
                                    </div>
                                </dl>
                            </aside>
                        </div>
                    </div>
                </section>


                <section className="screens">
                    <div className="container-fluid">
                        <div className="screens__container">
                            <h3 className="screens__title">
                               [ Selected Views ]
                            </h3>
                        </div>
                    </div>

                    {project.screenShots?.length > 0 && (
                        <div className="container-fluid">
                            {project.screenShots.map((image, index) => (
                                <div
                                    key={`${project.id}-screenshot-${index}`}
                                    className="screens-thumbnail"
                                >
                                    <FluidCanvas image={image} />
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <NextProject project={nextProject} />
            </main>

            <Footer />
        </div>
    );
};

export default ProjectInfo;
