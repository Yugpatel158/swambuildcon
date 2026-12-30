import ProjectListing from "./ProjectListing";

const CompletedProjectsPage = () => (
  <ProjectListing
    initialFilter="completed"
    header={{
      title: "Delivered",
      accent: "landmarks",
      intro: "Two decades of completed communities across Ahmedabad: homes that families have lived in, and loved, for years.",
      backgroundImage: "/Images/shree_swam.webp",
      pageName: "Completed projects",
      breadcrumb: [
        { name: "Home", path: "/" },
        { name: "Completed Projects", path: "/completed" },
      ],
    }}
  />
);

export default CompletedProjectsPage;
