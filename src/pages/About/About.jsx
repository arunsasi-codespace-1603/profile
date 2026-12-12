
import "./About.scss";
import { Building2, Download } from "lucide-react";

import { useEffect, useState } from "react";

import Navbar from "../../components/ui/Navbar/Navbar";
import Footer from "../../components/ui/Footer/Footer";
import FluidCanvas from "../../components/effects/FluidCanvas/FluidCanvas";
import ImageGrid from "../../components/ui/ImageGrid/ImageGrid";
import NoExperiance from "./NoExperiance/NoExperiance";

import {
    fetchProfile,
    fetchExperience,
} from "../../services/api";


const About = () => {
    const [profile, setProfile] = useState(null);
    const [experiences, setExperiences] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadAboutData = async () => {
            try {
                const [profileData, experienceData] = await Promise.all([
                    fetchProfile(),
                    fetchExperience(),
                ]);

                setProfile(profileData);
                setExperiences(experienceData);
            } catch (error) {
                console.error("Failed to fetch About data:", error.message);
            } finally {
                setLoading(false);
            }
        };

        loadAboutData();
    }, []);

    const handleDownloadResume = async () => {
        const url = profile?.resumeUrl;
        if (!url) return;

        // Add a timestamp to bypass browser & CDN cache
        const separator = url.includes("?") ? "&" : "?";
        const freshUrl = `${url}${separator}t=${Date.now()}`;

        try {
            if (freshUrl.includes("/image/upload/")) {
                const downloadUrl = freshUrl.replace(
                    "/image/upload/",
                    "/image/upload/fl_attachment:Resume/"
                );
                window.location.href = downloadUrl;
                return;
            }

            const response = await fetch(freshUrl, { cache: "no-store" });
            if (!response.ok) throw new Error("Network response was not ok");

            const blob = await response.blob();
            const blobUrl = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = blobUrl;
            link.download = "Resume.pdf";
            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            console.error("Direct download failed:", error);
            window.open(freshUrl, "_blank", "noopener,noreferrer");
        }
    }

    return (
        <div className="page-holder">
            <Navbar />

            <main>
                {/* About Header */}
                <section className="about-header">
                    <div className="container-fluid">
                        <div className="about-header__container">
                            <h1 className="about-header__title">
                                {profile?.headline
                                    ?.split("digital experiences.")
                                    .map((text, index) => (
                                        <span key={index}>
                                            {text}
                                            {index === 0 && (
                                                <>
                                                    <br />
                                                    digital experiences.
                                                </>
                                            )}
                                        </span>
                                    ))}
                            </h1>

                            <div className="about-header__para">
                                <p>{profile?.introduction}</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Profile */}
                <section className="profile">
                    <div className="container">
                        <div className="profile__container">
                            <div className="profile__image">
                                {profile?.profileImage && (
                                    <FluidCanvas
                                        image={profile.profileImage}
                                    />
                                )}
                            </div>

                            <div className="profile__desc">
                                <p className="text-indent">
                                    {profile?.profileDescription}
                                </p>

                                <div className="profile__cta">
                                    <button
                                        type="button"
                                        className="btn btn--primary"
                                        onClick={handleDownloadResume}
                                        disabled={!profile?.resumeUrl}
                                    >
                                        <span>
                                            <Download />
                                        </span>
                                        <span>Download Resume</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Experience */}
                <section className="section-content experience-block">
                    <div className="block">
                        <div className="container-fluid experience-block__heading">
                            <div className="section-content__title">
                                [ Experience ]
                            </div>
                        </div>
                    </div>

                    <div className="container">
                        <div className="experience-block__container">
                            <div className="experience-block__left">
                                <div className="experience-block__content">
                                    {profile?.experienceDescription?.map(
                                        (paragraph, index) => (
                                            <p key={index}>{paragraph}</p>
                                        )
                                    )}
                                </div>
                            </div>

                            <div className="experience-block__right">
                                {loading ? (
                                    <p>Loading experience...</p>
                                ) : experiences.length > 0 ? (
                                    experiences.map((experience) => (
                                        <div
                                            key={experience.id}
                                            className="experience-list"
                                        >
                                            <div className="experience-list__group">
                                                <div className="experience-list__logo">
                                                    {experience.thumbnail ? (
                                                        <img
                                                            src={experience.thumbnail}
                                                            alt={`${experience.companyName} logo`}
                                                        />
                                                    ) : (
                                                        <Building2
                                                            size={32}
                                                            strokeWidth={1.5}
                                                        />
                                                    )}
                                                </div>

                                                <div className="experience-list__content">
                                                    <div className="data-year">
                                                        {experience.startDate}
                                                        {" - "}
                                                        {experience.endDate ||
                                                            "Present"}
                                                    </div>

                                                    <div className="data-main">
                                                        <div className="position">
                                                            {experience.jobTitle}
                                                        </div>

                                                        <div className="name">
                                                            {experience.companyUrl ? (
                                                                <a
                                                                    href={experience.companyUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="hover-link"
                                                                >
                                                                    {experience.companyName}
                                                                </a>
                                                            ) : (
                                                                experience.companyName
                                                            )}
                                                        </div>

                                                        <div className="location">
                                                            {experience.location}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="experience-list__desc">
                                                {experience.jobDescription}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <NoExperiance />
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                <ImageGrid />
            </main>

            <Footer />
        </div>
    );
};

export default About;
