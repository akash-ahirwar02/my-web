import React from 'react';
import './Skills.css';

const skillsData = [
  { category: "Cloud Platforms", items: ["AWS", "GCP"] },
  { category: "Containerization", items: ["Docker", "Kubernetes"] },
  { category: "Infrastructure as Code", items: ["Terraform", "Ansible"] },
  { category: "CI/CD & Version Control", items: ["Jenkins", "Git", "GitHub"] },
  { category: "Monitoring & Security", items: ["Prometheus", "Grafana", "Trivy"] },
  { category: "Operating Systems", items: ["Linux (Ubuntu)"] }
];

const Skills = () => {
  return (
    <section id="skills" className="section bg-light">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">The tools and technologies I use to build robust infrastructure.</p>
        
        <div className="skills-grid">
          {skillsData.map((skillGroup, index) => (
            <div key={index} className="skill-category glass-card">
              <h3>{skillGroup.category}</h3>
              <div className="skill-items">
                {skillGroup.items.map((skill, i) => (
                  <span key={i} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
};

export default Skills;
