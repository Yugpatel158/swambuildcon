import React from "react";
import FeaturedProjects from "./FeaturedProjects";
import HeroHome from "./HeroHome/HeroHome";
import AboutHome from "./AboutHome/AboutHome";
import OurGoals from "./OurGoals/OurGoals";
import OnlyText from "./OnlyText/OnlyText";
import ContactCommon from "../ContactCommon/ContactCommon";

const HeroRoutes = () => {
    return (
        <div id="HeroRoutesContainer">
            <HeroHome />
            <AboutHome />
            <FeaturedProjects />
            <OurGoals />
            <OnlyText />
            {/* <ContactCommon /> */}
        </div>
    );
};

export default HeroRoutes;