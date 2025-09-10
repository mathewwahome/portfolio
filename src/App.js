import React, { useState, useEffect } from 'react';
import './App.css';

const PortfolioWebsite = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Header scroll effect
      setIsScrolled(window.scrollY > 50);

      // Active section detection
      const sections = ['home', 'portfolio', 'about', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          if (scrollPosition >= element.offsetTop && 
              scrollPosition < element.offsetTop + element.offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleProjectClick = (title) => {
    alert(`Project: ${title}\n\nClick to view live demo or source code.\n\nThis would typically open a detailed project page or modal with live demo links.`);
  };

  const portfolioItems = [
    {
      title: "E-Commerce Template",
      category: "Template",
      description: "Modern, responsive e-commerce template with advanced filtering, shopping cart functionality, and payment integration.",
      techs: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP"]
    },
    {
      title: "Corporate Website",
      category: "Full-Stack",
      description: "Professional corporate website with dynamic content management, contact forms, and SEO optimization.",
      techs: ["React", "Node.js", "MongoDB", "Sass", "Express"]
    },
    {
      title: "Portfolio Template Collection",
      category: "Template",
      description: "Clean, minimalist portfolio templates perfect for creatives, developers, and professionals.",
      techs: ["Vue.js", "Tailwind CSS", "GSAP", "Webpack"]
    },
    {
      title: "Admin Dashboard",
      category: "Application",
      description: "Comprehensive admin dashboard with real-time data visualization, user management, and analytics.",
      techs: ["Angular", "TypeScript", "Chart.js", "Material UI"]
    },
    {
      title: "Landing Page Suite",
      category: "Template",
      description: "High-converting landing page templates for various industries with A/B testing capabilities.",
      techs: ["HTML5", "CSS Grid", "jQuery", "PHP", "MySQL"]
    },
    {
      title: "Blog CMS Template",
      category: "CMS",
      description: "SEO-optimized blog template with custom CMS, multiple layouts, and social media integration.",
      techs: ["WordPress", "PHP", "MySQL", "REST API"]
    }
  ];

  const skills = [
    {
      icon: "⚡",
      title: "Frontend Development",
      description: "HTML5, CSS3, JavaScript, React, Vue.js, Angular, TypeScript"
    },
    {
      icon: "🔧",
      title: "Backend Development",
      description: "Node.js, PHP, Python, Express.js, Database Design"
    },
   
    {
      icon: "📱",
      title: "Modern Technologies",
      description: "Progressive Web Apps, API Integration, Cloud Services"
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Header */}
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <nav className="nav container">
          <div className="logo">Mathew Wahome</div>
          <ul className="nav-links">
            <li>
              <span 
                className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                onClick={(e) => handleSmoothScroll(e, 'home')}
              >
                Home
              </span>
            </li>
            <li>
              <span 
                className={`nav-link ${activeSection === 'portfolio' ? 'active' : ''}`}
                onClick={(e) => handleSmoothScroll(e, 'portfolio')}
              >
                Portfolio
              </span>
            </li>
            <li>
              <span 
                className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
                onClick={(e) => handleSmoothScroll(e, 'about')}
              >
                About
              </span>
            </li>
            <li>
              <span 
                className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                onClick={(e) => handleSmoothScroll(e, 'contact')}
              >
                Contact
              </span>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Web Developer</h1>
            <div className="hero-divider"></div>
            <p>Creating sophisticated, functional websites and templates that deliver exceptional user experiences</p>
            <button 
              className="cta-button"
              onClick={(e) => handleSmoothScroll(e, 'portfolio')}
            >
              View Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="section section-alt">
        <div className="container">
          <h2 className="section-title">Featured Work</h2>
          <div className="section-divider"></div>
          
          <div className="portfolio-grid">
            {portfolioItems.map((item, index) => (
              <div 
                key={index}
                className="portfolio-item"
                onClick={() => handleProjectClick(item.title)}
              >
                <div className="portfolio-image"></div>
                <div className="portfolio-content">
                  <div className="portfolio-header">
                    <h3>{item.title}</h3>
                    <span className="portfolio-category">{item.category}</span>
                  </div>
                  <p>{item.description}</p>
                  <div className="tech-stack">
                    {item.techs.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">About</h2>
          <div className="section-divider"></div>
          
          <div className="about-content">
            <p>I'm a passionate web developer with over 5 years of experience creating sophisticated websites and templates. My expertise spans the full development spectrum, from elegant front-end interfaces to robust back-end systems.</p>
            
            <p>I specialize in crafting high-quality templates that not only meet modern design standards but also provide exceptional user experiences and technical performance.</p>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <span className="skill-icon">{skill.icon}</span>
                  <h3>{skill.title}</h3>
                  <p>{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section section-dark">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="section-divider"></div>
          
          <div className="contact-grid">
            <div className="contact-item">
              <h3>Email</h3>
              <a href="mailto:mathewwahome@email.com">mathewwahome@email.com</a>
            </div>
            <div className="contact-item">
              <h3>Phone</h3>
              <a href="tel:+254743381134">+254743381134</a>
            </div>
            <div className="contact-item">
              <h3>GitHub</h3>
              <a href="https://github.com/mathewwahome" target="_blank" rel="noopener noreferrer">github.com/mathewwahome</a>
            </div>
            <div className="contact-item">
              <h3>LinkedIn</h3>
              <a href="https://linkedin.com/in/mathewwahome" target="_blank" rel="noopener noreferrer">linkedin.com/in/mathewwahome</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Mathew W. All rights reserved. | Professional Web Developer & Template Designer</p>
        </div>
      </footer>
    </div>
  );
};

export default PortfolioWebsite;