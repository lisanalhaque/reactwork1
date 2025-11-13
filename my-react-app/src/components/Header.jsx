import React from 'react';
import './Header.css';


function Header({ currentPage, setCurrentPage }) {
  return (
    <header>
      <nav>
        <div className="logo">🚗 Retro Cars</div>
        <ul className="nav-links">
          <li>
            <a
              href="#home"
              className={currentPage === 'home' ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                setCurrentPage('home');
              }}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className={currentPage === 'about' ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                setCurrentPage('about');
              }}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className={currentPage === 'contact' ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                setCurrentPage('contact');
              }}
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
