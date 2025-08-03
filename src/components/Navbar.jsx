import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    setIsOpen(false); // Close mobile menu on link click
  };

  return (
    <nav>
      {/* Navbar  */}
      <div className="fixed top-0 left-0 w-full flex justify-between items-center px-8 bg-white z-50 h-20">
        {/* Logo */}
        <div>
          <a href="/">
            <img src="/images/logo.png" alt="Logo" className="h-16" />
          </a>
        </div>

        {/* Desktop links */}
        <div className="hidden sm:flex space-x-6">
          <a
            href="#home"
            className=" text-gray-700 hover:underline transition "
          >
            Home
          </a>
          <a
            href="#services"
            className="text-gray-700 hover:underline transition "
          >
            Services
          </a>
          <a
            href="#portfolio"
            className="text-gray-700 hover:underline transition"
          >
            Portfolio
          </a>
          <a href="#about" className="text-gray-700 hover:underline transition">
            About Us
          </a>
          <a
            href="#contact"
            className="text-gray-700 hover:underline transition"
          >
            Contact
          </a>
        </div>

        {/* Mobile burger icon */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="sm:hidden text-3xl focus:outline-none"
        >
          {isOpen ? "✕" : "≡"}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`${
          isOpen ? "block" : "hidden"
        } sm:hidden fixed  w-full bg-softTeal text-center space-y-4 pt-24 pb-4 px-6 z-40 shadow-md`}
      >
        <a
          href="#home"
          className="block text-gray-700 hover:underline transition "
          onClick={handleLinkClick}
        >
          Home
        </a>
        <a
          href="#services"
          className="block text-gray-700 hover:underline transition "
          onClick={handleLinkClick}
        >
          Services
        </a>
        <a
          href="#portfolio"
          className="block text-gray-700 hover:underline transition"
          onClick={handleLinkClick}
        >
          Portfolio
        </a>
        <a
          href="#about"
          className="block text-gray-700 hover:underline transition"
          onClick={handleLinkClick}
        >
          About Us
        </a>
        <a
          href="#contact"
          className="block text-gray-700 hover:underline transition"
          onClick={handleLinkClick}
        >
          Contact
        </a>
      </div>
    </nav>
  );
}
