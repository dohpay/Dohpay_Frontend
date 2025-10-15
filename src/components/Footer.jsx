import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaInstagram, FaTiktok } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-amber-950 text-white">
      {/* Top Navigation Section */}
      <div className="max-w-7xl mx-auto px-6 py-8 border-b border-amber-800">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Brand Name */}
          <h2 className="text-2xl font-bold text-amber-500 mb-4 md:mb-0">DOHPAY SOLUTIONS</h2>

         <h4 className="text-lg text-white">Think, Feel, Innovate</h4>

          
          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-amber-300">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link to="/projects" className="hover:text-white transition-colors">Bablaz Sip Station</Link>
            <Link to="/careers" className="hover:text-white transition-colors">Careers</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link>
          </nav>
        </div>
      </div>

      {/* Middle Section */}
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-amber-500 mb-4">Contact Us</h3>
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-3">
              <FaPhone className="text-amber-400" />
              <span>0701240458</span>
            </div>
            <div className="flex items-center space-x-3">
              <FaEnvelope className="text-amber-400" />
              <span>info@dohpaysolutions.com</span>
            </div>
            <div className="flex items-center space-x-3">
              <FaMapMarkerAlt className="text-amber-400" />
              <span>Chandaria Business Innovation & Incubation Center, Kenyatta University</span>
            </div>
          </div>
        </div>

        {/* Right: Social Media */}
        <div className="flex flex-col items-center md:items-end">
          <h3 className="text-xl font-semibold text-amber-500 mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a
              href="https://www.instagram.com/dohpay_solutions"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-800 hover:bg-amber-600 transition-colors"
              aria-label="Instagram"
            >
              <FaInstagram className="w-5 h-5" />
            </a>
            <a
              href="https://ke.linkedin.com/company/dohpaysolutions"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-800 hover:bg-amber-600 transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-800 hover:bg-amber-600 transition-colors"
              aria-label="TikTok"
            >
              <FaTiktok className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 py-6 border-t border-amber-800">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Request Quote Button */}
          <Link
            to="/getquote"
            className="bg-amber-500 text-black font-medium px-6 py-2 rounded mb-4 md:mb-0 hover:bg-amber-400 transition-colors"
          >
            Request Quote
          </Link>
          
          {/* Copyright */}
          <p className="text-sm text-amber-300">
            © 2025 Dohpay Solutions. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;