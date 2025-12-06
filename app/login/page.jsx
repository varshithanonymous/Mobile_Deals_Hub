"use client";
import { useState } from "react";
import Link from "next/link";
import "./login.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Handle login
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <Link href="/" className="auth-logo">
            Mobile Deals Hub
          </Link>
          
          <h1>Welcome Back</h1>
          <p className="auth-subtitle">Sign in to your account</p>
          
          <div className="social-auth">
            <button className="social-btn google">
              <span>Continue with Google</span>
            </button>
            <button className="social-btn github">
              <span>Continue with GitHub</span>
            </button>
          </div>
          
          <div className="divider">
            <span>or</span>
          </div>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({...form, email: e.target.value})}
                required
                placeholder="your@email.com"
              />
            </div>
            
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({...form, password: e.target.value})}
                required
                placeholder="••••••••"
              />
            </div>
            
            <div className="form-footer">
              <label className="remember">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <Link href="/forgot-password" className="forgot-link">
                Forgot password?
              </Link>
            </div>
            
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
          
          <p className="auth-switch">
            Don't have an account?{" "}
            <Link href="/signup">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}