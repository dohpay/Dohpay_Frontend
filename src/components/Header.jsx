import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import mainlogo from "../assets/main logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed w-full z-50 bg-transparent">
      <nav className="glass-effect px-2 py-2">
        <div className="container mx-auto flex items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-black">
              <img
                src={mainlogo}
                alt="dohpay solutions"
                className="  h-14 rounded"
              />
            </Link>

            {/* <div className="flex flex-col justify-end h-20 ml-2">
              <h2 className="font-bold text-2xl text-amber-900">
                DOHPAY SOLUTIONS
              </h2>
              <h4 className="text-lg text-amber-900">Think, Feel, Innovate</h4>
            </div> */}
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks closeMenu={closeMenu} />
          </div>

          {/* Hamburger Button */}
          <button
            className="md:hidden text-black focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            {isOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="md:hidden mt-2 bg-white shadow-lg rounded-lg">
            <div className="flex flex-col space-y-2 px-4 py-3">
              <NavLinks closeMenu={closeMenu} isMobile />
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

/* Reusable navigation links */
const NavLinks = ({ closeMenu, isMobile }) => (
  <>
    {[
      { to: "/", text: "Home" },
      { to: "/about", text: "About Us" },
      { to: "/projects", text: "Bablaz-Sipstation" },
      { to: "/careers", text: "Careers" },
      { to: "/contacts", text: "Contacts Us" },
    ].map(({ to, text }) => (
      <Link
        key={to}
        to={to}
        onClick={closeMenu}
        className={`text-black hover:bg-amber-400 hover:rounded hover:p-2 transition-colors ${
          isMobile ? "block py-2" : "text-l"
        }`}
      >
        {text}
      </Link>
    ))}

    {/* Highlighted Button Link */}
    <Link
      to="/projects"
      onClick={closeMenu}
      className={`bg-amber-400 text-black text-lg font-medium px-6 py-2 rounded-md hover:bg-black hover:text-amber-400 transition-colors duration-300 ${
        isMobile ? "mt-2 block text-center" : "inline-block m-2"
      }`}
    >
      Bablaz-Sipstation
    </Link>
  </>
);

export default Header;
