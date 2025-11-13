const cars = [
    { name: "1965 Mustang", image: "/images/mustang.jpg" },
    { name: "1957 Chevy Bel Air", image: "/images/belair.jpg" },
    { name: "1972 Datsun 240Z", image: "/images/240z.jpg" }
];

export default function ClassicCars() {
    return (
        <section className="feature-section">
            <h2>Classic Cars</h2>
            <div className="feature-list">
                {cars.map(car => (
                    <div className="feature-card" key={car.name}>
                        <img src={car.image} alt={car.name} className="feature-image" />
                        <span className="feature-title">{car.name}</span>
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
