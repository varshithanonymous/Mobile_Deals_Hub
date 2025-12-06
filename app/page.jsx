"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState, useEffect } from "react";
import "./page.css";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Navbar />
      
      <main className="home-page">
        <section className="hero" style={{
          transform: `translateY(${scrollY * 0.5}px)`,
          opacity: 1 - scrollY / 500
        }}>
          <div className="hero-content">
            <h1 className="hero-headline animate-fade-in">
              Find Your Perfect Mobile Deal Today!
            </h1>
            <p className="hero-subheadline animate-fade-in-delay">
              Explore the best deals on the latest mobile phones. Unbeatable prices, exclusive offers, and fast delivery at your fingertips.
            </p>
            <div className="hero-ctas animate-fade-in-delay-2">
              <Link href="/signup" className="btn-primary-large">
                Shop Now
              </Link>
              <Link href="/features" className="btn-secondary-large">
                Discover Deals
              </Link>
            </div>
          </div>
        </section>
        
        <section className="features-preview">
          <div className="container">
            <h2 className="section-title">Why Choose Mobile Deals Hub?</h2>
            
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🚀</div>
                <h3>Lightning Fast</h3>
                <p>Experience blazing speeds with our optimized infrastructure</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🔒</div>
                <h3>Secure & Safe</h3>
                <p>Enterprise-grade security to protect your data</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">📱</div>
                <h3>Mobile Ready</h3>
                <p>Access from anywhere on any device</p>
              </div>
            </div>
          </div>
        </section>
        
        <section className="cta-section">
          <div className="container">
            <h2>Ready to Get Started?</h2>
            <p>Join thousands of satisfied users today</p>
            <Link href="/signup" className="btn-primary-large">
              Start Free Trial
            </Link>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
}