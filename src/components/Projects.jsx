import React from 'react';
import { ExternalLink, Code } from 'lucide-react';
import archCicd from '../assets/arch_cicd.png';
import archDevsecops from '../assets/arch_devsecops.png';
import archIac from '../assets/arch_iac.png';
import './Projects.css';

const projects = [
  {
    title: "Restaurant Website CI/CD Pipeline",
    tech: ["Jenkins", "Docker", "AWS EC2", "SonarQube"],
    description: "Designed a fully automated end-to-end CI/CD pipeline for a restaurant web app. Integrated GitHub Webhook with Jenkins, configured SonarQube Quality Gate (0 Bugs), and automated zero-downtime remote deployment via SSH.",
    github: "https://github.com/akash-ahirwar02/restaurant-website-",
    image: archCicd
  },
  {
    title: "E-Commerce App DevSecOps",
    tech: ["Kubernetes", "AWS EKS", "Trivy", "Maven"],
    description: "Built an end-to-end DevSecOps pipeline for a Java app. Implemented Shift Left security using SonarQube (SAST) and Trivy for container scanning. Orchestrated zero-downtime rolling deployment on an AWS EKS cluster.",
    github: "https://github.com/akash-ahirwar02/ecommerce-app",
    image: archDevsecops
  },
  {
    title: "AWS Infrastructure as Code (IaC)",
    tech: ["Terraform", "Ansible", "Nginx", "AWS"],
    description: "Automated complete AWS infrastructure provisioning using Terraform. Used Ansible playbooks with a role-based structure to configure web servers, demonstrating idempotent configuration management and full lifecycle control.",
    github: "https://github.com/akash-ahirwar02/terraform-ansible-html-pg/tree/main",
    image: archIac
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Real-world applications of DevOps principles and automation.</p>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass-card">
              {project.image && (
                <div className="project-image-container" style={{ marginBottom: '1.5rem', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                  <img src={project.image} alt={project.title} style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }} />
                </div>
              )}
              <div className="project-content">
                <h3>{project.title}</h3>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-badge">{tech}</span>
                  ))}
                </div>
                <p>{project.description}</p>
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                  <Code size={16} /> View Code
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center' }}>
          <a href="https://github.com/akash-ahirwar02?tab=repositories" target="_blank" rel="noreferrer" className="btn btn-primary">
            <ExternalLink size={18} style={{ marginRight: '0.5rem' }} /> Visit GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
