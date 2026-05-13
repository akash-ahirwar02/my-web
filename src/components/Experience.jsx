import React from 'react';
import { Briefcase, GraduationCap, Award } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="section bg-light">
      <div className="container">
        <h2 className="section-title">Experience & Certifications</h2>
        <p className="section-subtitle">My professional journey and continuous learning.</p>
        
        <div className="timeline-container">
          <div className="timeline-column">
            <h3 className="timeline-header">
              <Briefcase size={24} className="text-primary" /> Work Experience
            </h3>
            
            <div className="timeline-item glass-card">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">Oct 2024 - Present</span>
                <h4>Customer Support Executive</h4>
                <h5 className="timeline-company">Technotask Business Solutions</h5>
                <p>
                  Managed escalated customer issues from social media channels ensuring rapid resolution and SLA compliance. Demonstrated strong communication and problem-solving skills under pressure.
                </p>
                <div className="award-badge mt-2">
                  <Award size={16} /> Received Reward & Recognition (RnR) twice consecutively for 100% quality standards.
                </div>
              </div>
            </div>
            
            <h3 className="timeline-header" style={{marginTop: '3rem'}}>
              <Award size={24} className="text-primary" /> Certifications
            </h3>
            
            <div className="timeline-item glass-card cert-card">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date cert-badge">2026</span>
                <h4>DevOps Master Architect Program</h4>
                <h5 className="timeline-company">Intellipaat</h5>
                <p>
                  Comprehensive training in Docker, Kubernetes, Jenkins CI/CD, Terraform, AWS, Ansible, Git, Linux, and monitoring tools. Completed real-world capstone projects.
                </p>
              </div>
            </div>
          </div>
          
          <div className="timeline-column">
            <h3 className="timeline-header">
              <GraduationCap size={24} className="text-primary" /> Education
            </h3>
            
            <div className="timeline-item glass-card">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">2019 - 2023</span>
                <h4>B.Tech in Electronics & Communication Engineering</h4>
                <h5 className="timeline-company">Technocrats Institute of Technology Excellence, Bhopal</h5>
                <p>
                  Graduated with a CGPA of 8.39 (83.90%). Developed strong analytical skills and laid the foundation for my transition into Cloud and DevOps engineering.
                </p>
              </div>
            </div>

            <div className="timeline-item glass-card">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">2018 - 2019</span>
                <h4>12th (Maths & Science) - MP Board</h4>
                <h5 className="timeline-company">Suraj Premier Convent Hr. Sec. School, Bhopal</h5>
                <p>
                  Completed Higher Secondary Education with 75%.
                </p>
              </div>
            </div>

            <div className="timeline-item glass-card">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">2016 - 2017</span>
                <h4>10th - MP Board</h4>
                <h5 className="timeline-company">Suraj Premier Convent Hr. Sec. School, Bhopal</h5>
                <p>
                  Completed High School Education with 61%.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
