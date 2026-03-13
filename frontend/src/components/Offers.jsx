import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { fetchOffers } from "../utils/api";

const staticOffers = [
  {
    _id: "1",
    title: "Classic Bridal Package",
    description: "Includes HD Makeup, Hair Styling, and Saree Draping for one event.",
    discountPercent: 15,
    discountedPrice: 18000,
    originalPrice: 21000,
    services: ["Premium Products", "Professional Assistant", "On-time Service"],
    badge: "",
  },
  {
    _id: "2",
    title: "Wedding Mega Combo",
    description: "Full bridal transformation including Pre-bridal Glow, Muhurtham, and Reception looks.",
    discountPercent: 25,
    discountedPrice: 32000,
    originalPrice: 43000,
    services: ["Premium Products", "Professional Assistant", "On-time Service"],
    badge: "Best Value",
  },
  {
    _id: "3",
    title: "Group Party Booking",
    description: "Special discount for groups of 5+ guests. Perfect for bridesmaids and family.",
    discountPercent: 20,
    discountedPrice: 12000,
    originalPrice: 15000,
    services: ["Premium Products", "Professional Assistant", "On-time Service"],
    badge: "",
  },
];

export default function Offers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffers()
      .then((data) => setOffers(data.length > 0 ? data : staticOffers))
      .catch(() => setOffers(staticOffers))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="offers" className="py-24 bg-[#EDE6D8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-heading text-gray-900">Latest Exclusive Offers</h2>
          <p className="mt-4 text-gray-600">
            Unlock premium beauty at exceptional value. Limited time bridal packages for the upcoming season.
          </p>
          <div className="w-16 h-1 bg-gold mx-auto mt-6 rounded"></div>
        </div>

        {loading ? (
          <div className="flex justify-center mt-16">
            <Loader2 className="animate-spin text-gold" size={36} />
          </div>
        ) : (
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {offers.map((offer, i) => (
              <div
                key={offer._id}
                className={`rounded-2xl shadow-md p-8 relative ${
                  offer.badge === "Best Value"
                    ? "bg-[#F5E6C8] border-2 border-gold shadow-lg"
                    : "bg-white"
                }`}
              >
                {offer.badge && (
                  <span className="absolute top-6 right-6 bg-gold text-white text-xs px-3 py-1 rounded-full">
                    {offer.badge}
                  </span>
                )}
                <p className="text-gold font-semibold text-lg">{offer.discountPercent}% OFF</p>
                <h3 className="mt-2 text-xl font-heading">{offer.title}</h3>
                <p className="mt-4 text-gray-600 text-sm">{offer.description}</p>

                {offer.discountedPrice && (
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-gray-900">
                      ₹{offer.discountedPrice.toLocaleString("en-IN")}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      ₹{offer.originalPrice?.toLocaleString("en-IN")}
                    </span>
                  </div>
                )}

                <ul className="mt-6 space-y-3 text-sm text-gray-700">
                  {(offer.services?.length > 0 ? offer.services : ["Premium Products", "Professional Assistant", "On-time Service"]).map(
                    (s, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Check size={16} className="text-gold" />
                        {s}
                      </li>
                    )
                  )}
                </ul>

                <button
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="mt-8 w-full bg-gold text-white py-3 rounded-lg font-semibold hover:bg-darkGold transition"
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
