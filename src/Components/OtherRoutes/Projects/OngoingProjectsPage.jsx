import ProjectListing from "./ProjectListing";

const OngoingProjectsPage = () => (
  <ProjectListing
    initialFilter="ongoing"
    header={{
      title: "Ongoing",
      accent: "developments",
      intro: "Signature landmarks taking shape across Ahmedabad, built with precise engineering and timeless architectural distinction.",
      backgroundImage: "/Images/SignteImages/1.jpeg",
      pageName: "Live developments",
      breadcrumb: [
        { name: "Home", path: "/" },
        { name: "Ongoing Projects", path: "/ongoing" },
      ],
    }}
  />
);

export default OngoingProjectsPage;
