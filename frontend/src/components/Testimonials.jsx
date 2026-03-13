import { Star } from "lucide-react";

export default function Voices() {
  const testimonials = [
    {
      name: "Mithra",
      tag: "DECEMBER 2023 BRIDE",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
      text: "Sumithra made me look exactly how I had dreamed. The makeup stayed intact even after 10 hours of rituals and dancing!",
    },
    {
      name: "Anjali",
      tag: "RECEPTION LOOK",
      image:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80",
      text: "Her attention to detail is incredible. She understood my skin type and used products that didn’t feel heavy at all.",
    },
    {
      name: "Monika",
      tag: "DESTINATION BRIDE",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
      text: "Traveling with Sumithra for my destination wedding was the best decision. She was professional, punctual, and so calm.",
    },
  ];

  return (
    <section className="bg-[#F3F3F3] py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-serif text-gray-900">
            Voices of Our Brides
          </h2>

          <p className="mt-4 text-gray-600 text-sm">
            Real stories from women who trusted Sumithra Makeover for their most important day.
          </p>

          <div className="w-12 h-[3px] bg-[#E6A329] mx-auto mt-6 rounded"></div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-xl shadow-sm text-center border border-gray-100"
            >
              {/* Profile Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-full mx-auto object-cover mb-4"
              />

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="text-[#E6A329] fill-[#E6A329]"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-600 italic text-sm leading-relaxed">
                "{item.text}"
              </p>

              {/* Name */}
              <p className="mt-6 font-medium text-gray-900 text-sm">
                {item.name}
              </p>

              {/* Tag */}
              <p className="text-xs text-[#E6A329] mt-1 tracking-wide font-semibold">
                {item.tag}
              </p>
            </div>
          ))}

        </div>

        {/* Bottom Line */}
        <p className="text-center text-sm text-gray-600 mt-12">
          Read more 400+ reviews on{" "}
          <span className="text-pink-600 font-medium">Instagram</span> and{" "}
          <span className="text-blue-600 font-medium">Facebook</span>
        </p>

      </div>
    </section>
  );
}