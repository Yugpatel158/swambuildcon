import ProjectListing from "./ProjectListing";

const ProjectsPage = () => (
  <ProjectListing
    showFilter
    header={{
      title: "Signature residences",
      accent: "& landmarks",
      intro: "A collection of residences crafted with an enduring sense of elegance, comfort and architectural precision.",
      backgroundImage: "/Images/projectsImages/HomeCarousal3.jpeg",
      pageName: "SWAM portfolio",
      breadcrumb: [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
      ],
    }}
  />
);

export default ProjectsPage;
