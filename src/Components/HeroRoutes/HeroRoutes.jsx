import React from "react";
import FeaturedProjects from "./FeaturedProjects";
import HeroHome from "./HeroHome/HeroHome";
import AboutHome from "./AboutHome/AboutHome";
import OurGoals from "./OurGoals/OurGoals";
import OnlyText from "./OnlyText/OnlyText";

const HeroRoutes = () => {
    return (
        <div id="HeroRoutesContainer">
            <HeroHome />
            <AboutHome />
            <FeaturedProjects />
            <OnlyText />
            <OurGoals />
        </div>
    );
};

export default HeroRoutes;