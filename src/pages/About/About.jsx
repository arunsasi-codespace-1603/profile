import "./About.scss";

import Navbar from "../../components/ui/Navbar/Navbar";
import Footer from "../../components/ui/Footer/Footer";
import FluidCanvas from "../../components/effects/FluidCanvas/FluidCanvas";
import aboutData from "../../data/about.json";
const About = () => {
    const { profile, intro, experience, clients, contact } = aboutData;
    return (
        <div className="page-holder">
            <Navbar />
            <main>
                <section className="about-header">
                    <div className="container-fluid">
                        <div className="about-header__container">
                            <h1 className="about-header__title">
                                <span>Transforming ideas into timeless</span>
                                <span>digital experiences.</span>
                            </h1>

                            <div className="about-header__para">
                                <p>
                                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quia nesciunt beatae officiis eum. Esse animi aliquid alias? Sed expedita accusamus atque cum ex beatae doloremque unde, suscipit numquam aliquid cumque!
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="profile">
                    <div className="container">
                        <div className="profile__container">
                            <div className="profile__image">
                                <FluidCanvas image={profile.profileImage}></FluidCanvas>
                            </div>
                            <div className="profile__desc">
                                <p className="text-indent">
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam suscipit fugit saepe perspiciatis, aperiam, nesciunt asperiores, unde est dolor possimus et expedita eos eveniet illo cumque placeat dolore eligendi animi.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="section-content experiance-block">
                    <div class="block">
                        <div class="container-fluid experiance-block__heading">
                            <div class="section-content__title">Experience /</div>
                        </div>
                    </div>

                    <div class="container">
                        <div class="experiance-block__container">
                            <div class="experiance-block__left">
                                <div class="experiance-block__content">
                                    Each of these experiences played a role in shaping my approach to UI development — from refining code quality to working closely with designers and stakeholders to bring polished products to life.
                                </div>
                            </div>
                            <div class="experiance-block__right">

                                <div class="experiance-list">
                                    <div className="experiance-list__group">
                                        <div class="experiance-list__logo">
                                            dfd
                                        </div>
                                        <div class="experiance-list__content">
                                            <div class="data-year">
                                                2023 - 2024
                                            </div>
                                            <div class="data-main">
                                                <div class="name">Admaren Tech </div>
                                                <div class="position">UI/UX Designer</div>

                                            </div>
                                        </div>
                                    </div>

                                    <div className="experiance-list__desc">
                                        <p>
                                            BIP Red is the digital experience and innovation unit of BIP Group, focused on designing products and services that connect strategy, technology and user experience for large-scale companies and organizations.Ì
                                        </p>

                                        <p>
                                            As a Senior UI Designer, I worked on digital platforms and product experiences across different industries, collaborating with multidisciplinary teams to transform complex requirements into accessible, scalable and visually consistent interfaces.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>




            </main>
            <Footer />
        </div >
    );
};
export default About;