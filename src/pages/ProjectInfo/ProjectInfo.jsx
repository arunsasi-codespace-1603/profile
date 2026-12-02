
import "./ProjectInfo.scss";
import { ArrowUpRight } from "lucide-react";

import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
import Navbar from "../../components/ui/Navbar/Navbar";
import FluidCanvas from "../../components/effects/FluidCanvas/FluidCanvas";
import NextProject from "../../components/ui/NextProject/NextProject";
import Footer from "../../components/ui/Footer/Footer";
import { fetchProjects } from "../../services/api";

const ProjectInfo = () => {
    const { projectSlug } = useParams();

    const [project, setProject] = useState(null);
    const [nextProject, setNextProject] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const loadProjects = async () => {
            setLoading(true);

            try {
                const allProjects = await fetchProjects();

                if (!isMounted) return;

                // Ensure the API returns an array
                if (!Array.isArray(allProjects)) {
                    throw new Error("Invalid projects data");
                }

                const currentIndex = allProjects.findIndex(
                    (item) => item.slug === projectSlug
                );

                if (currentIndex === -1) {
                    setProject(null);
                    setNextProject(null);
                    return;
                }

                const currentProject = allProjects[currentIndex];

                setProject(currentProject);

                // Get the next project and loop to the first
                // project when the current project is the last one.
                const nextIndex =
                    (currentIndex + 1) % allProjects.length;

                setNextProject(
                    allProjects.length > 1
                        ? allProjects[nextIndex]
                        : null
                );
            } catch (error) {
                console.error("Failed to fetch projects:", error);

                if (isMounted) {
                    setProject(null);
                    setNextProject(null);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadProjects();

        return () => {
            isMounted = false;
        };
    }, [projectSlug]);

    // Loading state
    if (loading) {
        return (
            <div className="page-holder">
                <Navbar />

                <main className="page-loading">
                    <div className="container">
                        <div className="page-loading__container">
                            <div className="page-loading__text">
                                <p>Loading...</p>
                            </div>
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
        );
    }

    // Project not found
    if (!project) {
        return (
            <div className="page-holder">
                <Navbar />

                <main className="unknown-project">
                    <div className="container">
                        <div className="unknown-project__container">
                            <h1 className="unknown-project__title">
                                Nothing to see here.
                            </h1>

                            <div className="unknown-project__text">
                                <p>
                                    The project you're looking for
                                    isn't available right now.
                                    Explore my other projects instead.
                                </p>
                            </div>

                            <Link
                                to="/"
                                className="hover-link-active"
                            >
                                Back to home
                            </Link>
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
        );
    }

    // Only show Selected Views when valid images exist
    const screenshots = Array.isArray(project.screenShots)
        ? project.screenShots.filter(
            (image) =>
                typeof image === "string" &&
                image.trim().length > 0
        )
        : [];

    return (
        <div className="page-holder">
            <Navbar />

            <main className="project-info">
                {/* Project Hero */}
                <section
                    className="case-hero"
                    aria-labelledby="case-hero-title"
                >
                    <div className="container-fluid">
                        <div className="case-hero__main">
                            <h1
                                id="case-hero-title"
                                className="case-hero__caption"
                            >
                                {project.title}
                            </h1>

                            <p className="case-hero__text">
                                {project.company}
                            </p>
                        </div>
                    </div>

                    {project.image && (
                        <div className="case-hero__image">
                            <FluidCanvas image={project.image} />
                        </div>
                    )}
                </section>

                {/* Project Overview */}
                <section
                    className="project-brief"
                    aria-label="Project details"
                >
                    <div className="container-fluid">
                        <div className="project-brief__container">
                            <div className="project-brief__about">
                                <div className="short-dec">
                                    <div className="project-brief__title">
                                        [ Overview ]
                                    </div>

                                    <p>
                                        {project.shortDescription}
                                    </p>
                                </div>

                                {Array.isArray(
                                    project.fullDescription
                                ) &&
                                    project.fullDescription.length > 0 && (
                                        <div className="full-desc">
                                            <h4 className="full-desc__title">
                                                [ The Approach ]
                                            </h4>

                                            {project.fullDescription.map(
                                                (paragraph, index) => (
                                                    <p key={index}>
                                                        {paragraph}
                                                    </p>
                                                )
                                            )}
                                        </div>
                                    )}
                            </div>

                            {/* Project Summary */}
                            <aside
                                className="project-brief__summary"
                                aria-label="Project summary"
                            >
                                <dl className="project-summary">
                                    <div className="project-summary__row">
                                        <dt className="project-summary__label">
                                            Live Website
                                        </dt>

                                        <dd className="project-summary__value">
                                            {project.liveUrl ? (
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="hover-link-active live-link-cta"
                                                >
                                                    <span>Visit Website</span>
                                                    <span><ArrowUpRight /></span>
                                                </a>
                                            ) : (
                                                "Coming Soon"
                                            )}
                                        </dd>
                                    </div>
                                    <div className="project-summary__row">
                                        <dt className="project-summary__label">
                                            Built For
                                        </dt>

                                        <dd className="project-summary__value">
                                            {project.company || "—"}
                                        </dd>
                                    </div>
                                    <div className="project-summary__row">
                                        <dt className="project-summary__label">
                                            Year
                                        </dt>

                                        <dd className="project-summary__value">
                                            {project.year || "—"}
                                        </dd>
                                    </div>

                                    <div className="project-summary__row">
                                        <dt className="project-summary__label">
                                            Category
                                        </dt>

                                        <dd className="project-summary__value">
                                            {project.category || "—"}
                                        </dd>
                                    </div>
                                    <div className="project-summary__row">
                                        <dt className="project-summary__label">
                                            Tech stack
                                        </dt>

                                        <dd className="project-summary__value">
                                            {Array.isArray(project.techStack)
                                                ? project.techStack.join(", ")
                                                : "—"}
                                        </dd>
                                    </div>
                                </dl>
                            </aside>
                        </div>
                    </div>
                </section>

                {/* Selected Views: hidden when no images exist */}
                {screenshots.length > 0 && (
                    <section className="screens">
                        <div className="container-fluid">
                            <div className="screens__container">
                                <h3 className="screens__title">
                                    [ Selected Views ]
                                </h3>
                            </div>

                            <div className="screens__gallery">
                                {screenshots.map((image, index) => (
                                    <div
                                        key={`${project.id}-screenshot-${index}`}
                                        className="screens-thumbnail"
                                    >
                                        <FluidCanvas image={image} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Next Project */}
                {nextProject && (
                    <NextProject project={nextProject} />
                )}
            </main>

            <Footer />
        </div>
    );
};

export default ProjectInfo;
