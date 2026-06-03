import React from "react";

function Services() {
  const services = [
    {
      title: "AI Chatbots",
      desc: "Smart conversational AI chatbots for automation, customer support, and business growth.",
      icon: "🤖",
    },
    {
      title: "Mobile App Development",
      desc: "High-performance Android & iOS apps with modern UI/UX and scalable architecture.",
      icon: "📱",
    },
    {
      title: "Social Media Marketing",
      desc: "Grow your brand with targeted campaigns, content strategy, and engagement optimization.",
      icon: "📣",
    },
    {
      title: "Data Visualization",
      desc: "Turn raw data into interactive dashboards and meaningful business insights.",
      icon: "📊",
    },
    {
      title: "Machine Learning",
      desc: "Predictive models, automation systems, and intelligent data-driven solutions.",
      icon: "🧠",
    },
    {
      title: "Deep Learning",
      desc: "Advanced AI systems including neural networks, NLP, and computer vision solutions.",
      icon: "⚙️",
    },
  ];

  return (
    <section className="services">
      <h2 className="services-title">Our Services</h2>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;