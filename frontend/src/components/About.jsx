export default function About() {
  return (
    <section id="about" className="py-24 bg-lightBg">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* Image Side */}
        <div className="relative">
          <img
            src="/about.jpg"
            alt="Founder"
            className="rounded-2xl shadow-lg"
          />

          {/* 5000+ Card */}
          <div className="absolute -bottom-6 right-6 bg-white shadow-xl px-6 py-4 rounded-xl">
            <p className="text-gold font-bold text-xl">5,000+</p>
            <p className="text-xs text-gray-500">
              BRIDES TRANSFORMED
            </p>
          </div>
        </div>

        {/* Content Side */}
        <div>
          <p className="text-gold font-semibold text-sm uppercase tracking-wide">
            Our Story
          </p>

          <h2 className="text-4xl font-heading mt-4 text-darkText">
            About Sumithra Makeover
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Founded by lead artist Sumithra, our studio in Ambattur has been 
            a sanctuary for brides across Chennai for over a decade. 
            We believe that makeup shouldn’t hide you; it should reveal 
            the most radiant version of you.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            With a focus on luxury products and personalized skin analysis, 
            we ensure that every bride feels comfortable, confident, and 
            captivating on her big day. From traditional South Indian bridal 
            looks to contemporary western transformations, our expertise 
            is as diverse as our clientele.
          </p>

          <div className="mt-6">
            <p className="font-semibold">Sumithra K.</p>
            <p className="text-sm text-gold">
              Lead Makeup Artist & Founder
            </p>
          </div>

          <button className="mt-8 bg-gold hover:bg-darkGold transition text-white px-6 py-3 rounded-lg">
            Learn More About Us →
          </button>
        </div>

      </div>
    </section>
  );
}