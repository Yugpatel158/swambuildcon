import { useEffect } from "react";
import "./AboutUs.css";
import CommonHeader from "../CommonHeader/CommonHeader";
import OurVision from "../OurVision/OurVision";
import OurMission from "../OurMission/OurMission";
import OurHistory from "../OurHistory/OurHistory";
const AboutUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div id="AboutUsContainer">
      <CommonHeader
        title="Transforming Your Space With Excellencee"
        backgroundImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80"
        pageName="ABOUT US"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />
      <div className="MaxWidthContainer MarginAuto">
        <OurVision />
      </div>
      <OurMission />
      <OurHistory />
    </div>
  );
};

export default AboutUs;
