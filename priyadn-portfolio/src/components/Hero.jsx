import "../styles/hero.css";
import profile from "../assets/profile.jpg";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <h4>Hello, It's Me 👋</h4>

          <h1>
            Priya <span>DN</span>
          </h1>

          <h3>
            AI & ML Student | <span>Frontend Developer</span>
          </h3>

          <p>
            I am passionate about designing and developing responsive,
            user-friendly websites using HTML, CSS, JavaScript, React, and
            modern web technologies. I enjoy learning new skills and building
            creative projects.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View Projects <FaArrowRight />
            </a>

            <a href="/resume.pdf" download className="btn btn-secondary">
              <FaDownload /> Resume
            </a>
          </div>

          {/* Social Icons */}
          <div className="social-icons">
            <a
              href="https://github.com/priyadn129-pixel"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>
          </div>

        </div>

        {/* Right Image */}
        <div className="hero-image">

        
          <div className="image-circle">
            <img src={profile} alt="Priya DN" />
            
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;