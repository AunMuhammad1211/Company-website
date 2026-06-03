import React from "react";
function ContactUs() {
  return (
    <section className="contact">
      <div className="contact-left">
        <span className="section-tag">
          CONTACT US
        </span>

        <h2>
          Let's Build Something Amazing Together
        </h2>

        <p>
          Have a project in mind? Looking for AI
          automation, business solutions, or software
          development services? Reach out to our team.
        </p>

        <div className="contact-details">
          <div>
            <h4>Email</h4>
            <p>info@aabsolutions.com</p>
          </div>

          <div>
            <h4>Phone</h4>
            <p>+92 370 0405067</p>
          </div>

          <div>
            <h4>Location</h4>
            <p>Lahore, Pakistan</p>
          </div>
        </div>
      </div>

      <div className="contact-right">
        <form className="contact-form">
          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            rows="5"
            placeholder="Tell us about your project..."
          ></textarea>

          <button type="submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactUs;