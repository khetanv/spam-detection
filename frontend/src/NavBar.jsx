import React from 'react';
import './NavBar.css'; // See CSS below
import './About.jsx'

function NavBar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h1 className="site-title">SPAM DETECTION</h1>
      </div>

      <div className="nav-center">
        <a href="/about">/about</a>
        <a href="/sustainability">/sustainability</a>
        <a href="/faq">/faq</a>
      </div>
    </nav>
  );
}

export default NavBar;
