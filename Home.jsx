import React from 'react';
import './Home.css';
// Import your profile image from assets folder
import profileImage from '../assets/profile.jpg';

const Home = () => {
  const techStack = [
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" },
  ];

  return (
    <div className="home-container">
      <div className="home-content">
        {/* Left: Text */}
        <div className="home-text">
          <h1 className="home-title">
            Welcome to <span className="gradient-text">My Portfolio</span>
          </h1>
          <h2 className="home-subtitle">
            Hi, I'm <span className="highlight-name">Mark</span>
          </h2>
          <p className="home-description">
            Full-Stack Developer building modern, performant web applications with cutting-edge technologies.
          </p>
          <div className="home-buttons">
            <button 
              onClick={() => {
                const element = document.getElementById('projects');
                if (element) {
                  window.scrollTo({
                    top: element.offsetTop - 100,
                    behavior: 'smooth'
                  });
                }
              }}
              className="home-btn home-btn-primary"
            >
              View Projects
            </button>
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  window.scrollTo({
                    top: element.offsetTop - 100,
                    behavior: 'smooth'
                  });
                }
              }}
              className="home-btn home-btn-secondary"
            >
              Contact Me
            </button>
          </div>
        </div>

        {/* Right: Animation */}
        <div className="home-animation">
          <div className="orbit-container">
            {/* Central Profile */}
            <div className="central-profile">
              <div className="profile-image-wrapper">
                <div className="profile-image-placeholder">
                  {/* Your profile image - will be circular */}
                  <img 
                    src={profileImage} 
                    alt="Mark" 
                    className="profile-image"
                    onError={(e) => {
                      // Fallback if image doesn't load
                      console.error("Profile image failed to load");
                      e.target.style.display = 'none';
                      // You could add fallback initials here if needed
                    }}
                  />
                </div>
                <div className="profile-glow"></div>
              </div>
            </div>

            {/* Orbit Ring */}
            <div className="orbit-ring"></div>

            {/* Rotating Icons */}
            <div className="rotating-orbit">
              {techStack.map((tech, index) => {
                const angle = (index / techStack.length) * 360;
                const radius = 180;
                
                const iconStyle = {
                  transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`
                };

                return (
                  <div 
                    key={tech.name} 
                    className="orbit-item" 
                    style={iconStyle}
                    title={tech.name}
                  >
                    <div className="icon-container">
                      <img 
                        src={tech.icon} 
                        alt={tech.name} 
                        className="tech-icon"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;