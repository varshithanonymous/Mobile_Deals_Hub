import Link from "next/link";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>Mobile Deals Hub</h3>
          <p>Your complete solution</p>
        </div>
        
        <div className="footer-links">
          <div className="footer-column">
            <h4>Product</h4>
            
          </div>
          
          <div className="footer-column">
            <h4>Company</h4>
                        <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2024 Mobile Deals Hub. All rights reserved.</p>
      </div>
    </footer>
  );
}