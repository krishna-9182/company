import React from "react";
import "./Footer.css"; // Make sure to create Footer.css with your styles

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Social & Contact */}
        <div className="footer-section social-contact">
          <h3>Connect With Us</h3>
          <div className="social-links">
              <ul className="social-links">
    <li><a href="#">Instagram</a></li>
    <li><a href="#">Facebook</a></li>
    <li><a href="#">Linkedin</a></li>
    <li><a href="#">Youtube</a></li>
    <li><a href="#">Whatsapp</a></li>
  </ul>
          </div>
        <div className="footer-section contact-group">
  <h3>Reach Us At</h3>
  <ul>
    <li>+91 9182528306</li>
    <li>connect@thinkSphere.in</li>
    <li>1-11, Pedda Venkatagiri, Khammam</li>
    <li>Telangana, 507003</li>
  </ul>
</div>
        </div>

        {/* Our Services */}
        <div className="footer-section">
          <h3>Our Services</h3>
          <ul>
            <li>Website Development</li>
            <li>Digital Marketing</li>
            <li>SEO Service</li>
            <li>NFC Digital Business Cards</li>
          </ul>
        </div>

        {/* More From Us */}
        <div className="footer-section">
          <h3>More From Us</h3>
          <ul>
            <li>ReGain Learning</li>
            <li>Hire Tick</li>
            <li>Intern Certify</li>
            <li>Lok Fashion</li>
          </ul>
        </div>

        {/* Our Portfolio */}
        <div className="footer-section">
          <h3>Our Portfolio</h3>
          <ul>
            <li>Shopping</li>
            <li>LMS / Education</li>
            <li>Interiors / Construction</li>
            <li>Photography</li>
            <li>Nonprofits / NGO</li>
            <li>Blogging / News</li>
            <li>Hospitality</li>
            <li>Travel / Booking</li>
            <li>Imports / Exports</li>
            <li>Healthcare</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Get Quote</li>
            <li>Our Portfolio</li>
            <li>What We Do</li>
            <li>Policies</li>
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Cancellation & Refund</li>
            <li>Terms and Conditions</li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li>Makers Team</li>
            <li>About Company</li>
            <li>Our Blogs</li>
            <li>Our Ratings</li>
            <li>Careers</li>
            <li>Support</li>
            <li>Call Us</li>
            <li>Mail Us</li>
            <li>Contact Us</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 The Website Makers. All rights reserved.</p>
      </div>
    </footer>
  );
}
