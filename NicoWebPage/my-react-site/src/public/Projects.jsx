import Carousel from "react-bootstrap/Carousel";
import webpageImg from "../assets/StockImage.jpg";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "Project 1",
      description: "A web app built with React.",
      image: webpageImg,
      link: "#",
    },
    {
      title: "Project 2",
      description: "A mobile app using Flutter.",
      image: "https://via.placeholder.com/800x400?text=Project+2",
      link: "#",
    },
    {
      title: "Project 3",
      description: "An API with Node.js.",
      image: "https://via.placeholder.com/800x400?text=Project+3",
      link: "#",
    },
  ];

  return (
    <div className="projects-container">
      <Carousel>
        {projects.map((project, index) => (
          <Carousel.Item key={index}>
            <img
              className="d-block w-100"
              src={project.image}
              alt={project.title}
              style={{
                maxWidth: "100%",
                maxHeight: "700px",
                margin: "0 auto",
              }}
            />
            <Carousel.Caption>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} className="btn btn-primary">
                View Project
              </a>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}

export default Projects;
