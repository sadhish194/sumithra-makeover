import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const offset = 80; // navbar height
      const top =
        section.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({
        top,
        behavior: "smooth",
      });

      setIsOpen(false); // close mobile menu
    }
  };

  return (
    <nav className="fixed w-full z-50 backdrop-blur-md bg-white/80 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1
          onClick={() => handleScroll("home")}
          className="text-lg font-serif font-bold text-[#E6A329] cursor-pointer"
        >
          ✦ Sumithra Makeover
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-gray-700">
          <li onClick={() => handleScroll("about")} className="hover:text-[#E6A329] cursor-pointer">ABOUT</li>
          <li onClick={() => handleScroll("services")} className="hover:text-[#E6A329] cursor-pointer">SERVICES</li>
          <li onClick={() => handleScroll("offers")} className="hover:text-[#E6A329] cursor-pointer">OFFERS</li>
          <li onClick={() => handleScroll("gallery")} className="hover:text-[#E6A329] cursor-pointer">GALLERY</li>
          <li onClick={() => handleScroll("contact")} className="hover:text-[#E6A329] cursor-pointer">CONTACT</li>
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-4">

          {/* Phone (Desktop Only) */}
          <div className="hidden lg:flex items-center gap-2 border border-[#E6A329] text-[#E6A329] px-4 py-2 rounded-full text-sm">
            <Phone size={16} /> 63814 59575
          </div>

          {/* Button */}
          <button
            onClick={() => handleScroll("contact")}
            className="bg-[#E6A329] hover:bg-yellow-600 text-white px-5 py-2 rounded-lg text-sm font-semibold transition"
          >
            Book Appointment
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-6 space-y-4 text-sm font-medium text-gray-700 shadow-md">
          <div onClick={() => handleScroll("about")} className="cursor-pointer">ABOUT</div>
          <div onClick={() => handleScroll("services")} className="cursor-pointer">SERVICES</div>
          <div onClick={() => handleScroll("offers")} className="cursor-pointer">OFFERS</div>
          <div onClick={() => handleScroll("gallery")} className="cursor-pointer">GALLERY</div>
          <div onClick={() => handleScroll("contact")} className="cursor-pointer">CONTACT</div>

          <div className="flex items-center gap-2 border border-[#E6A329] text-[#E6A329] px-4 py-2 rounded-full text-sm w-fit">
            <Phone size={16} /> 98765 43210
          </div>
        </div>
      )}
    </nav>
  );
}