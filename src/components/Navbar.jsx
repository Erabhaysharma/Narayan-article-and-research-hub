import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";


const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  // Core Style Objects to force layout
  const wrapperStyle = {
    width: '100vw',           // Forces 100% viewport width
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e5e7eb',
    position: 'fixed',        // Keeps it at the top
    top: 0,
    left: 0,
    zIndex: 9999,             // Ensures it sits above everything
    fontFamily: 'sans-serif'
  };

  const containerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 40px',
    height: '80px',
    maxWidth: '100%',         // Ensures no shrinking
    margin: '0 auto'
  };

  const logoStyle = {
    display: 'flex',
    flexDirection: 'column',
    textDecoration: 'none'
  };

  const navLinksStyle = {
    display: 'flex',
    gap: '30px',
    listStyle: 'none',
    alignItems: 'center'
  };

  const btnSolid = {
    backgroundColor: '#d4a017',
    color: 'white',
    padding: '10px 24px',
    borderRadius: '6px',
    border: 'none',
    fontWeight: 'bold',
    cursor: 'pointer'
  };

  const btnOutline = {
    backgroundColor: 'white',
    color: '#003366',
    padding: '10px 20px',
    borderRadius: '6px',
    border: '1px solid #d1d5db',
    marginRight: '12px',
    cursor: 'pointer'
  };

  return (
    <nav style={wrapperStyle}>
      {/* Internal CSS for Hover and Responsiveness */}
      <style>{`
        @media (max-width: 1024px) {
          .desktop-only { display: none !important; }
          .mobile-btn { display: block !important; }
        }
        .nav-a { text-decoration: none; color: #5f6368; font-weight: 500; font-size: 15px; }
        .nav-a:hover { color: #003366; }
      `}</style>

      <div style={containerStyle}>
        {/* 1. Logo Section */}
        <div style={logoStyle}>
          <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#003366' }}>Narayan <span style={{clor:'#d4a017'}}> ARTICLE</span></span>
          <div style={{ height: '3px', backgroundColor: '#003366', width: '90%', marginTop: '2px' }}></div>
        </div>

        {/* 2. Desktop Links */}
        <div className="desktop-only" style={navLinksStyle}>
          <a href="/" className="nav-a">Home</a>
          <a href="#" className="nav-a">My Articles</a>
          <a href="#" className="nav-a">Categories</a>
          <a href="#" className="nav-a">About Me</a>
        </div>

        {/* 3. Buttons */}
        <div className="desktop-only" style={{ display: 'flex', alignItems: 'center' }}>
          <button style={btnOutline}>Write New Article</button>
          <button onClick={() => navigate("/auth")} style={btnSolid}>Log In</button>
        </div>

        {/* 4. Mobile Toggle Button */}
        <button 
          className="mobile-btn"
          onClick={() => setIsOpen(!isOpen)}
          style={{ display: 'none', background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#003366' }}
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div style={{ padding: '20px', backgroundColor: 'white', borderTop: '1px solid #eee', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <a href="#" className="nav-a">Home</a>
          <a href="#" className="nav-a">My Articles</a>
          <a href="#" className="nav-a">Categories</a>
          <button style={{...btnOutline, width: '100%', marginBottom: '10px'}}>Write New Article</button>
          <button onClick={() => navigate("/auth")}  style={{...btnSolid, width: '100%'}}>Log In</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;