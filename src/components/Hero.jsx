import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import './Hero.css';
import akashAhirwarImg from '../assets/akash-ahirwar.png';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="bg-gradient-blob" style={{ top: '10%', left: '-10%' }}></div>
      <div className="bg-gradient-blob" style={{ bottom: '10%', right: '-10%', background: 'radial-gradient(circle, rgba(14,165,233,0.05) 0%, rgba(255,255,255,0) 70%)' }}></div>
      
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <div className="hero-badge">👋 Welcome to my portfolio</div>
          <h1 className="hero-title">
            Hi, I'm <span className="text-gradient">Akash Ahirwar</span><br/>
            DevOps Engineer
          </h1>
          <p className="hero-subtitle">
            Linux • Docker • Kubernetes • Terraform • AWS <br/>
            Built Through Real Projects. Passionate about automation and scalable systems.
          </p>
          <div className="hero-cta">
            <a href="#contact" className="btn btn-primary">
              Let's Talk <ArrowRight size={18} />
            </a>
            <a href="https://drive.google.com/uc?export=download&id=1OtPKOTmu7dAkrn-Nc8JUn8hgm4LpAHMP" className="btn btn-outline">
              Download CV <Download size={18} />
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper animate-float">
          <img src={akashAhirwarImg} alt="Akash Ahirwar" className="hero-image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
