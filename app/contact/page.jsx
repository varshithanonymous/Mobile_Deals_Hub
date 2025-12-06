"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import "./contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    
    setLoading(false);
    setSuccess(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Navbar />
      
      <main className="contact-page">
        <section className="contact-hero">
          <h1>Get in Touch</h1>
          <p>We'd love to hear from you</p>
        </section>
        
        <section className="contact-content">
          <div className="container">
            <div className="contact-grid">
              <div className="contact-info">
                <h2>Contact Information</h2>
                
                <div className="info-item">
                  <div className="info-icon">✉️</div>
                  <div>
                    <h3>Email</h3>
                    <p>support@mobiledeals.com</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon">📞</div>
                  <div>
                    <h3>Phone</h3>
                    <p>+1-800-555-0123</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon">📍</div>
                  <div>
                    <h3>Address</h3>
                    <p>123 Mobile Street, Suite 456, Tech City, USA</p>
                  </div>
                </div>
              </div>
              
              <div className="contact-form-container">
                {success ? (
                  <div className="success-message">
                    <div className="success-icon">✓</div>
                    <h2>Thank You!</h2>
                    <p>We've received your message and will get back to you soon.</p>
                    <button onClick={() => setSuccess(false)} className="btn-primary">
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({...form, name: e.target.value})}
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({...form, email: e.target.value})}
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Message</label>
                      <textarea
                        value={form.message}
                        onChange={(e) => setForm({...form, message: e.target.value})}
                        required
                        rows="5"
                      />
                    </div>
                    
                    <button type="submit" className="submit-btn" disabled={loading}>
                      {loading ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
}