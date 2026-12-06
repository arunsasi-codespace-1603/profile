import "./NextProject.scss";

import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import FluidCanvas from "../../effects/FluidCanvas/FluidCanvas";

const NextProject = ({ project }) => {
    return (
        <section className="section-content next-project">
            <div className="container-fluid">
                <div className="next-project__container">
                    <div className="next-project__title">
                       [ Next Project ]
                    </div>
                </div>
            </div>

            <div className="next-project__media">
                <div className="next-project__thumbnail">
                    <FluidCanvas image={project.image} />
                </div>

                <div className="next-project-card">
                    <div className="next-project-card__year">
                        {project.year}
                    </div>
                    <h3 className="next-project-card__title">
                        {project.title}
                    </h3>

                    <div className="next-project-card__desc">
                        <p>
                            {project.shortDescription}
                        </p>
                    </div>
                    <Link
                        className="btn btn--primary button-view-project"
                        to={`/project/${project.slug}`}
                    >
                        Explore Project
                        <span className="btn__icon" aria-hidden="true">
                            <ArrowUpRight />
                        </span>
                    </Link>
                </div>
            </div>
        </section >
    )
};
export default NextProject;