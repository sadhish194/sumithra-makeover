import { Instagram, Facebook, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Footer() {

  const currentYear = new Date().getFullYear();

  const [email, setEmail] = useState("");

  const quickLinks = [
    { label: "Home", id: "home" },
    { label: "About Us", id: "about" },
    { label: "Services", id: "services" },
    { label: "Our Portfolio", id: "gallery" },
    { label: "Contact Us", id: "contact" },
  ];

  const services = [
    "Bridal HD Makeup",
    "Hairstyling",
    "Skin Treatments",
    "Saree Draping",
    "Mehendi Art",
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const offset = 80;
      const top =
        section.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }
  };

  const handleNewsletter = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email.");
      return;
    }

    console.log("Subscribed Email:", email);
    alert("Subscribed Successfully!");
    setEmail("");
  };

  return (
    <footer className="bg-[#F3EDE4] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Grid */}
        <div className="grid md:grid-cols-4 gap-12">

          {/* Column 1 */}
          <div>
            <h3 className="text-lg font-serif text-[#E6A329] font-semibold">
              ✦ Sumithra Makeover
            </h3>

            <p className="mt-6 text-sm text-gray-600 leading-relaxed">
              Chennai's premier destination for high-definition bridal makeup
              and luxury beauty services. Let us make your dream look a reality.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-gray-100 transition"
              >
                <Instagram size={16} />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-gray-100 transition"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider text-gray-900 mb-6">
              QUICK LINKS
            </h4>

            <ul className="space-y-3 text-sm text-gray-600">
              {quickLinks.map((link, index) => (
                <li
                  key={index}
                  onClick={() => scrollToSection(link.id)}
                  className="hover:text-black cursor-pointer transition"
                >
                  {link.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider text-gray-900 mb-6">
              OUR SERVICES
            </h4>

            <ul className="space-y-3 text-sm text-gray-600">
              {services.map((service, index) => (
                <li key={index}>{service}</li>
              ))}
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider text-gray-900 mb-6">
              NEWSLETTER
            </h4>

            <p className="text-sm text-gray-600 mb-6">
              Subscribe to get beauty tips and exclusive seasonal offers.
            </p>

            <form onSubmit={handleNewsletter} className="flex">
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-l-lg border border-gray-300 text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#E6A329] text-white px-4 rounded-r-lg flex items-center justify-center hover:bg-yellow-600 transition"
              >
                <ArrowRight size={18} />
              </button>
            </form>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 mt-16 pt-8 text-center text-sm text-gray-600">
          <p>
            © {currentYear} Sumithra Makeover. All rights reserved. Designed for Excellence.
          </p>

          <div className="flex justify-center gap-8 mt-4">
            <span className="hover:text-black cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-black cursor-pointer">
              Terms of Service
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}