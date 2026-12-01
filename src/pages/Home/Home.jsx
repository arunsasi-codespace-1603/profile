
import "./Home.scss";

import { useEffect, useState } from "react";

import Navbar from "../../components/ui/Navbar/Navbar";
import HeroBanner from "../../components/ui/HeroBanner/HeroBanner";
import ProjectCard from "../../components/ui/ProjectCard/ProjectCard";
import Footer from "../../components/ui/Footer/Footer";

import { fetchProjects, fetchHeroContent } from "../../services/api";
import FluidCanvas from "../../components/effects/FluidCanvas/FluidCanvas";

const Home = () => {
    const [latestProjects, setLatestProjects] = useState([]);
    const [heroData, setHeroData] = useState({});

    useEffect(() => {
        const loadHomeData = async () => {
            try {
                const [hero, projectsData] = await Promise.all([
                    fetchHeroContent(),
                    fetchProjects(),
                ]);

                setHeroData(hero);
                setLatestProjects(projectsData);
            } catch (error) {
                console.error("Error fetching home data:", error);
            }
        };

        loadHomeData();
    }, []);

    return (
        <div className="page-wrapper">
            <Navbar />

            <main>
                <HeroBanner heroContent={heroData} />
                <FluidCanvas image={heroData.heroThumb} />
                <section className="section-content section-projects">
                    <div className="container-fluid">
                        <div className="section-content__container">
                            <div className="section-content__group">
                                <h3 className="section-content__title">
                                    [ Selected Projects ]
                                </h3>
                            </div>
                        </div>
                    </div>

                    <div className="project-list">
                        <div className="container-fluid">
                            <div className="row">
                                {latestProjects.map((project, index) => (
                                    <div
                                        key={project.id}
                                        className="project-list__column"
                                    >
                                        <ProjectCard
                                            project={project}
                                            index={index + 1}
                                        />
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

export default Home;
