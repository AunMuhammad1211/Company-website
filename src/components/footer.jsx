import React from "react";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">

        <div className="footer-brand">
          <h3>
            Artificial Automation
            Business Solution
          </h3>

          <p>
            Empowering businesses with AI,
            automation, and digital innovation.
          </p>
        </div>

        <div className="footer-links">
          <h4>Company</h4>

          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">Projects</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-links">
          <h4>Services</h4>

          <a href="#">AI Automation</a>
          <a href="#">Web Development</a>
          <a href="#">Data Analytics</a>
          <a href="#">Cloud Solutions</a>
        </div>

        <div className="footer-links">
          <h4>Follow Us</h4>

          <a href="#">LinkedIn</a>
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Artificial Automation Business Solution.
        All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;