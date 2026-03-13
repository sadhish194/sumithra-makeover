import { MessageCircle, Award } from "lucide-react";

export default function Hero() {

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

  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-screen overflow-hidden text-center"
    >

      {/* Background */}
      <img
        src="/hero-landscape.jpg"
        alt="Bridal Makeup"
        className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
      />

      <div className="absolute inset-0 bg-black/65"></div>

      <div className="relative z-10 w-full max-w-6xl px-6 mx-auto text-white">

        {/* Badge */}
        <div className="flex justify-center">
          <div className="px-6 py-2 text-xs font-semibold tracking-wide border rounded-full backdrop-blur-xl bg-gradient-to-r from-gold/20 to-gold/10 border-gold/40 text-gold sm:text-sm">
            Premier Bridal Studio in Chennai
          </div>
        </div>

        {/* Heading */}
        <h1 className="mt-6 text-3xl leading-tight font-heading sm:text-4xl md:text-5xl lg:text-6xl">
          Elegance in{" "}
          <span className="italic font-bold text-gold">
            Every Brushstroke
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto mt-6 text-sm text-gray-200 sm:text-base md:text-lg">
          Professional Bridal & Beauty Experts enhancing your natural beauty
          for weddings, engagements, and special occasions.
        </p>

        {/* Buttons */}
        <div className="flex flex-col items-center justify-center gap-4 mt-8 sm:flex-row">
          <button
            onClick={() => scrollToSection("contact")}
            className="w-full px-6 py-3 font-semibold text-white transition rounded-lg bg-gold hover:opacity-90 sm:w-auto"
          >
            Book Appointment
          </button>

          <button
            onClick={() => scrollToSection("gallery")}
            className="w-full px-6 py-3 font-medium text-black bg-white rounded-lg sm:w-auto"
          >
            View Gallery
          </button>
        </div>

        {/* Info Row */}
        <div className="flex flex-col items-center justify-center gap-8 mt-10 text-xs text-gray-200 md:flex-row sm:text-sm">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center border rounded-full w-9 h-9 border-gold/40">
              <MessageCircle size={18} className="text-gold" />
            </div>
            <span>WhatsApp Booking Available</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center border rounded-full w-9 h-9 border-gold/40">
              <Award size={18} className="text-gold" />
            </div>
            <span>10+ Years Excellence</span>
          </div>
        </div>

      </div>
    </section>
  );
}