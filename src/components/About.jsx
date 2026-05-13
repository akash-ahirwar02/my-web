import React from 'react';
import { Terminal, Server, Code, Layers } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Bridging the gap between development and operations.</p>
        
        <div className="about-content">
          <div className="about-text glass-card">
            <h3>My Profile</h3>
            <p>
              I am a motivated <strong>B.Tech (ECE)</strong> graduate and a certified <strong>DevOps Master Architect (Intellipaat)</strong>. My journey in tech is driven by a deep curiosity for how large-scale applications are deployed, managed, and scaled efficiently.
            </p>
            <p>
              I have strong practical knowledge of <strong>CI/CD pipelines</strong>, <strong>containerization</strong>, and <strong>cloud infrastructure</strong>. My skills in Git, Docker, Kubernetes, Jenkins, Terraform, and AWS have been honed through intensive project-based learning and hands-on labs.
            </p>
            <p>
              I am eager to contribute to a fast-paced DevOps team, grow through real-world challenges, and help build scalable, automated, and highly reliable systems.
            </p>
            <div className="stats-container">
              <div className="stat-item">
                <span className="stat-number text-gradient">3+</span>
                <span className="stat-label">Major DevOps<br/>Projects</span>
              </div>
              <div className="stat-item">
                <span className="stat-number text-gradient">15+</span>
                <span className="stat-label">Technologies<br/>Mastered</span>
              </div>
              <div className="stat-item">
                <span className="stat-number text-gradient">100%</span>
                <span className="stat-label">Quality Award<br/>Winner</span>
              </div>
            </div>
          </div>
          
          <div className="about-cards">
            <div className="glass-card feature-card">
              <div className="feature-icon"><Terminal size={24} /></div>
              <h4>Automation & CI/CD</h4>
              <p>Designing pipelines using Jenkins and GitHub Webhooks to ensure rapid and secure deployments.</p>
            </div>
            <div className="glass-card feature-card">
              <div className="feature-icon"><Server size={24} /></div>
              <h4>Cloud Infrastructure</h4>
              <p>Architecting robust solutions on AWS (EC2, S3, IAM, VPC, EKS) using industry best practices.</p>
            </div>
            <div className="glass-card feature-card">
              <div className="feature-icon"><Layers size={24} /></div>
              <h4>Containerization</h4>
              <p>Expertise in Docker and Kubernetes for building resilient, microservices-based architectures.</p>
            </div>
            <div className="glass-card feature-card">
              <div className="feature-icon"><Code size={24} /></div>
              <h4>Infrastructure as Code</h4>
              <p>Managing infrastructure reliably and predictably using Terraform (HCL) and Ansible playbooks.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
