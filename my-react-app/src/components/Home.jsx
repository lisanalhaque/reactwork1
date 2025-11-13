import React from 'react';
import './Home.css';
import ClassicCars from "./ClassicCars";
import AutoParts from "./AutoParts";
import Customization from "./Customization";


function Home() {
  return (
    <section id="home">
      <div className="hero">
        <h1>Welcome to Retro Cars</h1>
        <p>Your one-stop destination for classic automobiles and vintage accessories</p>
      </div>

      {/* Car Images Section */}
      <div className="car-showcase">
        <div className="car-image">
          <img src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop" alt="Luxury Car 1" />
        </div>
        <div className="car-image">
          <img src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop" alt="Luxury Car 2" />
        </div>
      </div>

      <div className="cards">
        <div className="card">
          <div className="card-icon">🏎️</div>
          <h3>Classic Cars</h3>
          <p>Discover our collection of beautifully restored vintage automobiles from the golden era of motoring. Each car tells a unique story.</p>
        </div>
        <div className="card">
          <div className="card-icon">🔧</div>
          <h3>Auto Parts</h3>
          <p>Find authentic replacement parts and accessories for your classic ride. We stock everything from engine components to trim pieces.</p>
        </div>
        <div className="card">
          <div className="card-icon">🎨</div>
          <h3>Customization</h3>
          <p>Transform your vintage car with our custom paint jobs, upholstery, and performance upgrades while maintaining its classic charm.</p>
        </div>
      </div>
      {/* ...your existing Home page content remains above... */}

      <ClassicCars />
      <AutoParts />
      <Customization />
      {/* ABOUT SECTION */}
      <section id="about-section">
        <div className="about-content">
          <h2>About Us</h2>
          <p>Passion for classic automobiles since 1975</p>
          <p>
            Retro Cars was founded in 1975 by a group of automobile enthusiasts who shared a deep passion for classic vehicles. For nearly five decades, we've been dedicated to preserving the beauty and craftsmanship of vintage automobiles.
          </p>
          <p>
            Our mission is to keep the spirit of classic motoring alive by providing quality restorations, authentic parts, and expert services to fellow enthusiasts around the world.
          </p>
          <ul>
            <li><b>Restoration Services:</b> Full frame-off restorations to concours-level quality</li>
            <li><b>Parts & Accessories:</b> Original and reproduction parts for various classic models</li>
            <li><b>Expert Consultation:</b> Professional advice on maintenance, restoration, and customization</li>
            <li><b>Community Events:</b> Regular car shows, meetups, and vintage rallies</li>
          </ul>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact-section" style={{ marginTop: '50px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '18px' }}>Get In Touch</h2>
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert(`Thank you for your message, ${e.target.name.value}! We will get back to you soon.`);
            e.target.reset();
          }}
        >
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input type="text" name="name" id="name" required placeholder="Enter your name" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input type="email" name="email" id="email" required placeholder="Enter your email" />
          </div>
          <div className="form-group">
            <label htmlFor="subject">Subject:</label>
            <input type="text" name="subject" id="subject" required placeholder="Subject" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message:</label>
            <textarea name="message" id="message" required placeholder="Tell us about your project"></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      </section>


    </section>

  );
}

export default Home;
