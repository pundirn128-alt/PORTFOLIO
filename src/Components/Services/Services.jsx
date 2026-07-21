import React from "react";
import "./Services.css";



import recipe from "../../assets/recipe.jpeg";
import todo from "../../assets/todo.jpeg";
import ecommerce from "../../assets/ecommerce.jpeg";
import portfolio from "../../assets/portfolio.jpeg";

const services = [
  {
    number: "01",
    image: recipe,
    title: "AI Recipe Recommendation System",
    description:
      "ML-based recipe recommendation system that suggests recipes using available ingredients."
  },
  {
    number: "02",
    image: todo,
    title: "To-Do List App",
    description:
      "Task management application with add, update, delete and mark-complete features."
  },
  {
    number: "03",
    image: ecommerce,
    title: "E-Commerce Website",
    description:
      "Responsive online shopping website with product listing, cart and checkout."
  },
  {
    number: "04",
    image: portfolio,
    title: "Personal Portfolio",
    description:
      "Modern React portfolio showcasing my skills, projects and achievements."
  }
];

const Services = () => {
  return (
    <div id="projects" className="services">
      <h1>My Projects</h1>

      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-format" key={index}>
            <img
              src={service.image}
              alt={service.title}
              className="project-img"
            />

            <h3>{service.number}</h3>

            <h2>{service.title}</h2>

            <p>{service.description}</p>

            <a href="#" className="project-btn">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;