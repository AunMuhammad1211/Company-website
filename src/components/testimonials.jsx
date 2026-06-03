import React from "react";
function Testimonials() {
  const testimonials = [
    {
      name: "Michael Johnson",
      role: "CEO, TechVision",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "Artificial Automation Business Solution transformed our operations through intelligent automation. We saved countless hours every week.",
    },
    {
      name: "Sarah Williams",
      role: "Marketing Director",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "Their AI-powered solutions helped us streamline our marketing workflows and improve campaign performance significantly.",
    },
    {
      name: "David Smith",
      role: "Operations Manager",
      image: "https://randomuser.me/api/portraits/men/67.jpg",
      review:
        "Professional team, innovative solutions, and exceptional support. The automation tools delivered immediate business value.",
    },
    {
        name: "Emily Davis",
        role: "Sales Manager",
        image: "https://randomuser.me/api/portraits/women/56.jpg",
        review:
          "The implementation was seamless, and the results exceeded our expectations. Highly recommended!",
    }
  ];

  return (
    <section className="testimonials">
      <div className="testimonials-header">
        <span>TESTIMONIALS</span>

        <h2>What Our Clients Say</h2>

        <p>
          Trusted by businesses worldwide to deliver
          automation, AI, and digital transformation solutions.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <div key={index} className="testimonial-card">
            <div className="stars">
              ★★★★★
            </div>

            <p className="review">
              "{item.review}"
            </p>

            <div className="client-info">
              <img
                src={item.image}
                alt={item.name}
              />

              <div>
                <h4>{item.name}</h4>
                <span>{item.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;