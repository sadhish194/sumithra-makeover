import { useEffect, useState } from "react";
import {
  Sparkles, Heart, User, Scissors, Clock,
  CheckCircle, Flower, Shirt, Loader2,
} from "lucide-react";
import { fetchServices } from "../utils/api";

const iconMap = {
  makeup: <Sparkles size={18} />,
  hair: <Scissors size={18} />,
  skin: <Clock size={18} />,
  grooming: <CheckCircle size={18} />,
  mehendi: <Flower size={18} />,
  saree: <Shirt size={18} />,
  engagement: <Heart size={18} />,
  party: <User size={18} />,
};

const staticServices = [
  { _id: "1", title: "Bridal Makeup", description: "Our signature service. Long-lasting, high-definition makeup tailored for the modern bride.", category: "makeup", price: 12000 },
  { _id: "2", title: "Engagement Makeup", description: "Radiant and fresh looks perfect for your pre-wedding celebrations and photography.", category: "makeup", price: 6000 },
  { _id: "3", title: "Party Makeup", description: "Elegant evening transformations for wedding guests and special social events.", category: "makeup", price: 3500 },
  { _id: "4", title: "Hair Styling", description: "Exquisite bridal buns, braids, and extensions customized to your outfit and face shape.", category: "hair", price: 4000 },
  { _id: "5", title: "Facials & Skin", description: "Pre-bridal skin preparation and glow-enhancing treatments for a flawless base.", category: "skin", price: 2500 },
  { _id: "6", title: "Threading & Waxing", description: "Essential grooming services performed with precision and skin-safe techniques.", category: "grooming", price: 800 },
  { _id: "7", title: "Mehendi Designs", description: "Traditional and contemporary henna art for hands and feet by skilled artists.", category: "mehendi", price: 3000 },
  { _id: "8", title: "Saree Draping", description: "Perfect pleating and pinning for all types of silks and designer drapes.", category: "saree", price: 1500 },
];

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices()
      .then((data) => setServices(data.length > 0 ? data : staticServices))
      .catch(() => setServices(staticServices))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="services" className="py-24 bg-[#F5F2EE]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-heading text-gray-900">Our Premium Services</h2>
          <p className="mt-4 text-gray-600">
            Tailored beauty solutions for your most precious moments, using only the finest international brands.
          </p>
          <div className="w-16 h-1 bg-gold mx-auto mt-6 rounded"></div>
        </div>

        {loading ? (
          <div className="flex justify-center mt-16">
            <Loader2 className="animate-spin text-gold" size={36} />
          </div>
        ) : (
          <div className="mt-16 grid md:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service._id} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold mb-4">
                  {iconMap[service.category] || <Sparkles size={18} />}
                </div>
                <h3 className="font-semibold text-gray-900">{service.title}</h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{service.description}</p>
                {service.price && (
                  <p className="mt-3 text-xs font-semibold text-gold">
                    Starting ₹{service.price.toLocaleString("en-IN")}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
