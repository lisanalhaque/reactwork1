const parts = [
    { name: "Vintage Carburetor", image: "/images/carburetor.jpg" },
    { name: "Retro Steering Wheel", image: "/images/steering.jpg" },
    { name: "Chrome Bumper", image: "/images/bumper.jpg" }
];

export default function AutoParts() {
    return (
        <section className="feature-section">
            <h2>Auto Parts</h2>
            <div className="feature-list">
                {parts.map(part => (
                    <div className="feature-card" key={part.name}>
                        <img src={part.image} alt={part.name} className="feature-image" />
                        <span className="feature-title">{part.name}</span>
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
