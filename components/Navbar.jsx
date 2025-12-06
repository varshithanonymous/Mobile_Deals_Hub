"use client";
import Link from "next/link";
import { useState } from "react";
import "./navbar.css";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link href="/" className="nav-logo">
          Mobile Deals Hub
        </Link>
        
        <div className="nav-menu">
          <div className="nav-links">
            <Link href="/" className="nav-link">Home</Link>
            <Link href="/about" className="nav-link">About</Link>
            <Link href="/contact" className="nav-link">Contact</Link>
          </div>
          
          <div className="auth-buttons">
              <Link href="/login" className="btn-secondary">Log In</Link>
              <Link href="/signup" className="btn-primary">Sign Up</Link>
            </div>
        </div>
        
        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>
      </div>
      
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Link href="/" className="mobile-nav-link">Home</Link>
            <Link href="/about" className="mobile-nav-link">About</Link>
            <Link href="/contact" className="mobile-nav-link">Contact</Link>
          <div className="auth-buttons">
              <Link href="/login" className="btn-secondary">Log In</Link>
              <Link href="/signup" className="btn-primary">Sign Up</Link>
            </div>
        </div>
      )}
    </nav>
  );
}