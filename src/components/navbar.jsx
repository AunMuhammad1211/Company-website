function Navbar({ scrollToSection, refs }) {
  return (
    <nav className="navbar">
      <div className="logo-section">
        <div className="logo">
          <img src="/company logo.jpeg" alt="Company Logo" />
        </div>

        <h2>Artificial Automation Business Solution</h2>
      </div>

      <div className="nav-links">
        <button onClick={() => scrollToSection(refs.homeRef)}>Home</button>
        <button onClick={() => scrollToSection(refs.servicesRef)}>Services</button>
        <button onClick={() => scrollToSection(refs.projectsRef)}>Projects</button>
        <button onClick={() => scrollToSection(refs.testimonialsRef)}>Testimonials</button>
        <button onClick={() => scrollToSection(refs.blogRef)}>Blog</button>
        <button onClick={() => scrollToSection(refs.contactRef)}>Contact Us</button>
      </div>
    </nav>
  );
}

export default Navbar;