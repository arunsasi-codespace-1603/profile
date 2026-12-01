import "./ProjectCard.scss";

import { Link } from "react-router";
import FluidCanvas from "../../../components/effects/FluidCanvas/FluidCanvas";

const ProjectCard = ({ project, index }) => {
    return (
        <Link to={`/project/${project.slug}`}>
            <article className="project-card">
                <div className="project-card__thumbnail">
                    <FluidCanvas image={project.thumbnail} />
                </div>
                <div className="project-card__content">
                    <div className="project-card__group">
                        <div className="project-card__number">[{String(index).padStart(2, "0")}]</div>
                        <h4 className="project-card__title">
                            {project.title}
                        </h4>
                    </div>
                </div>
            </article>
        </Link>
    );
};

export default ProjectCard;