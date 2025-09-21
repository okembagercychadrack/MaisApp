import './App.css';

function Header() {
  return (
    <header>
      <div className="container header-content">
        <div className="logo">IMAF COOPÉRATION</div>
        <nav className="nav">
          <a href="#accueil">Accueil</a>
          <a href="#apropos">À propos</a>
          <a href="#projets">Projets</a>
          <a href="#ressources">Ressources</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="menu-toggle">☰</button>
      </div>
    </header>
  );
}

function HeroSection() {
  const handleButtonClick = (action) => {
    console.log(action);
  };

  return (
    <section className="hero" id="accueil">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>IMAF COOPERATION</h1>
          <p>Contribuer à la libération de l'Afrique par l'informatique — formation, innovation et coopération.</p>
          <div className="buttons">
            <button className="btn btn-primary" onClick={() => handleButtonClick('Adhérer')}>
              Adhérer
            </button>
            <button className="btn btn-secondary" onClick={() => handleButtonClick('Projets')}>
              Voir nos projets
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            <div className="placeholder-content">
              <span>Image représentant l'innovation technologique en Afrique</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about" id="apropos">
      <div className="container">
        <h2>À propos d'IMAF COOPERATION</h2>
        <p className="intro-text">Notre mission est de contribuer à la souveraineté technologique de l'Afrique en développant des solutions innovantes et en formant la prochaine génération de talents numériques.</p>
        
        <div className="vision-approach">
          <div className="vision-box">
            <div className="icon">🌍</div>
            <h3>Notre Vision</h3>
            <p>Nous envisageons une Afrique où les jeunes talents s'approprient les technologies numériques pour créer des solutions adaptées aux défis du continent et compétitives sur la scène internationale.</p>
          </div>
          
          <div className="approach-box">
            <div className="icon">🚀</div>
            <h3>Notre Approche</h3>
            <p>Par la formation, l'incubation de projets innovants et le renforcement des coopérations intra-africaines, nous construisons un écosystème technologique solidaire et durable.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="projects" id="projets">
      <div className="container">
        <h2>Nos Projets</h2>
        <p className="section-intro">Découvrez nos initiatives pour transformer le paysage technologique africain</p>
        
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-icon">💻</div>
            <h3>Formation</h3>
            <p>Programmes de formation aux technologies émergentes pour la jeunesse africaine.</p>
            <a href="#formation" className="project-link">En savoir plus →</a>
          </div>
          
          <div className="project-card">
            <div className="project-icon">✨</div>
            <h3>Innovation</h3>
            <p>Incubation de projets technologiques répondant aux défis du continent.</p>
            <a href="#innovation" className="project-link">En savoir plus →</a>
          </div>
          
          <div className="project-card">
            <div className="project-icon">🤝</div>
            <h3>Coopération</h3>
            <p>Renforcement des collaborations entre acteurs tech africains.</p>
            <a href="#cooperation" className="project-link">En savoir plus →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResourcesSection() {
  return (
    <section className="resources" id="ressources">
      <div className="container">
        <h2>Ressources</h2>
        <p className="section-intro">Découvrez nos publications, guides et ressources pour vous former et vous informer sur l'écosystème technologique africain.</p>
        
        <div className="resources-grid">
          <div className="resource-item">
            <h3>Publications</h3>
            <p>Études et analyses sur l'innovation technologique en Afrique</p>
            <div className="resource-count">12 publications</div>
          </div>
          
          <div className="resource-item">
            <h3>Guides pratiques</h3>
            <p>Ressources pour développer vos compétences numériques</p>
            <div className="resource-count">8 guides</div>
          </div>
          
          <div className="resource-item">
            <h3>Formations en ligne</h3>
            <p>Cours accessibles pour tous sur les technologies émergentes</p>
            <div className="resource-count">5 formations</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-content">
          <div className="contact-text">
            <h2>Restons en contact</h2>
            <p>Rejoignez notre communauté et participez à la transformation numérique de l'Afrique</p>
            <div className="contact-info">
              <p>📧 contact@imafcooperation.org</p>
              <p>📱 +221 XX XXX XX XX</p>
              <p>🏠 Dakar, Sénégal</p>
            </div>
          </div>
          
          <div className="contact-form">
            <form>
              <input type="text" placeholder="Votre nom" />
              <input type="email" placeholder="Votre email" />
              <textarea placeholder="Votre message"></textarea>
              <button type="submit" className="btn btn-primary">Envoyer</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>IMAF COOPERATION</h3>
            <p>Contribuer à la libération de l'Afrique par l'informatique — formation, innovation et coopération.</p>
          </div>
          
          <div className="footer-section">
            <h4>Liens rapides</h4>
            <ul>
              <li><a href="#accueil">Accueil</a></li>
              <li><a href="#apropos">À propos</a></li>
              <li><a href="#projets">Projets</a></li>
              <li><a href="#ressources">Ressources</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Réseaux sociaux</h4>
            <div className="social-links">
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="LinkedIn">👔</a>
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📸</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} IMAF COOPERATION. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="App">
      <Header />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ResourcesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;