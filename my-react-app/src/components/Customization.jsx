const customizations = [
  { name: "Custom Paint", image: "/images/paint.jpg" },
  { name: "Leather Interior", image: "/images/interior.jpg" },
  { name: "Performance Tuning", image: "/images/tuning.jpg" }
];

export default function Customization() {
  return (
    <section className="feature-section">
      <h2>Customization</h2>
      <div className="feature-list">
        {customizations.map(option => (
          <div className="feature-card" key={option.name}>
            <img src={option.image} alt={option.name} className="feature-image" />
            <span className="feature-title">{option.name}</span>
          </div>
        ))}
        
      </div>
      <div className="para">
                <p>
                    Discover timeless designs and legendary engineering in our restored classics.
                </p>
            </div>
      
    </section>
  );
}
