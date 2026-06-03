function Partners() {
  const partners = [
    {
      name: "Apple",
      logo: "/download-removebg-preview.png",
    },
    {
      name: "Microsoft",
      logo: "/microsoft-removebg-preview.png",
    },
    {
      name: "Tesla",
      logo: "/tesla.png",
    },
    {
      name: "Devsinc",
      logo: "/devsinc.jpg",
    },
    {
      name: "NetSol",
      logo: "/net.png",
    },
    
  ];

  return (
    <section className="partners">
  <div className="slider">
    <div className="slide-track">
      {partners.map((partner, index) => (
        <div key={index} className="partner-card">
          <img
            src={partner.logo}
            alt={partner.name}
            className="partner-logo"
          />
          <span>{partner.name}</span>
        </div>
      ))}
    </div>
  </div>
</section>
  );
}

export default Partners;