import React from 'react';
import './About.css';

function About() {
  return (
    <section id="about">
      <div className="hero">
        <h1>About Us</h1>
        <p>Passion for classic automobiles since 1975</p>
      </div>

      <div className="about-content">
        <h2>Our Story</h2>
        <p>Retro Cars was founded in 1975 by a group of automobile enthusiasts who shared a deep passion for classic vehicles. For nearly five decades, we've been dedicated to preserving the beauty and craftsmanship of vintage automobiles.</p>
        
        <p>Our mission is to keep the spirit of classic motoring alive by providing quality restorations, authentic parts, and expert services to fellow enthusiasts around the world.</p>

        <h2>What We Offer</h2>
        <p><strong>Restoration Services:</strong> Full frame-off restorations to concours-level quality</p>
        <p><strong>Parts & Accessories:</strong> Original and reproduction parts for various classic models</p>
        <p><strong>Expert Consultation:</strong> Professional advice on maintenance, restoration, and customization</p>
        <p><strong>Community Events:</strong> Regular car shows, meetups, and vintage rallies</p>
      </div>
    </section>
  );
}

export default About;
