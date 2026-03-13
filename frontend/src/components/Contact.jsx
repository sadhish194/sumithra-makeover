import { MapPin, Mail, Phone, CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { bookAppointment, submitContact } from "../utils/api";

export default function Contact() {
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    email: "",
    service: "",
    appointmentDate: "",
    appointmentTime: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.customerName || !formData.phone || !formData.service) {
      setError("Please fill in Name, Phone, and Service.");
      return;
    }

    setLoading(true);
    try {
      // Try booking as appointment first (has date), else contact inquiry
      let result;
      if (formData.appointmentDate) {
        result = await bookAppointment(formData);
      } else {
        result = await submitContact({
          name: formData.customerName,
          phone: formData.phone,
          email: formData.email,
          subject: formData.service,
          message: formData.message || "Appointment inquiry",
        });
      }

      if (result.success) {
        setSuccess(true);
        setFormData({ customerName: "", phone: "", email: "", service: "", appointmentDate: "", appointmentTime: "", message: "" });
        setTimeout(() => setSuccess(false), 5000);
      } else {
        setError(result.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Unable to connect to server. Please try WhatsApp instead.");
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    const message = `Hello Sumithra Makeover,\n\nName: ${formData.customerName}\nPhone: ${formData.phone}\nService: ${formData.service}\nDate: ${formData.appointmentDate || "TBD"}\nMessage: ${formData.message}`;
    window.open(`https://wa.me/916381459575?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="contact" className="bg-[#F5F5F5] py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">

        {/* LEFT */}
        <div>
          <h2 className="text-3xl font-serif text-gray-900">Visit Our Studio</h2>
          <p className="mt-4 text-gray-600 text-sm">
            We are located in the heart of Ambattur, easily accessible for all Chennai brides.
          </p>

          <div className="mt-8 space-y-6 text-sm">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-yellow-100 rounded-lg text-[#E6A329]"><MapPin size={18} /></div>
              <div>
                <p className="font-medium text-gray-900">Address</p>
                <p className="text-gray-600">12/3, MTH Road, Near Ambattur OT, Chennai - 600053</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-yellow-100 rounded-lg text-[#E6A329]"><Mail size={18} /></div>
              <div>
                <p className="font-medium text-gray-900">Email</p>
                <p className="text-gray-600">hello@sumithramakeover.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-yellow-100 rounded-lg text-[#E6A329]"><Phone size={18} /></div>
              <div>
                <p className="font-medium text-gray-900">Phone / WhatsApp</p>
                <p className="text-gray-600">+91 63814 59575</p>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl overflow-hidden shadow-lg border">
            <iframe
              src="https://www.google.com/maps?q=13.106,80.173&hl=en&z=15&output=embed"
              width="100%" height="300" style={{ border: 0 }} loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-white p-10 rounded-2xl shadow-md">
          <h3 className="text-2xl font-serif text-gray-900">Book Your Appointment</h3>
          <p className="text-sm text-gray-600 mt-2">Fill in your details and we'll confirm within 24 hours.</p>

          {success && (
            <div className="mt-4 flex items-center gap-2 bg-green-50 text-green-700 px-4 py-3 rounded-lg text-sm">
              <CheckCircle size={18} /> Appointment booked! We'll contact you soon.
            </div>
          )}
          {error && (
            <div className="mt-4 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" name="customerName" value={formData.customerName} onChange={handleChange}
                placeholder="Your name *" className="border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E6A329]" />
              <input type="text" name="phone" value={formData.phone} onChange={handleChange}
                placeholder="Phone *" className="border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E6A329]" />
            </div>

            <input type="email" name="email" value={formData.email} onChange={handleChange}
              placeholder="Email address" className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E6A329]" />

            <select name="service" value={formData.service} onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E6A329]">
              <option value="">Select Service *</option>
              <option>Bridal Makeup</option>
              <option>Engagement Makeup</option>
              <option>Party Makeup</option>
              <option>Hair Styling</option>
              <option>Facials & Skin</option>
              <option>Threading & Waxing</option>
              <option>Mehendi Designs</option>
              <option>Saree Draping</option>
            </select>

            <div className="grid grid-cols-2 gap-4">
              <input type="date" name="appointmentDate" value={formData.appointmentDate} onChange={handleChange}
                className="border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E6A329]" />
              <input type="text" name="appointmentTime" value={formData.appointmentTime} onChange={handleChange}
                placeholder="Preferred time (e.g. 10 AM)" className="border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E6A329]" />
            </div>

            <textarea rows="3" name="message" value={formData.message} onChange={handleChange}
              placeholder="Mention your wedding date, venue, or special requests..."
              className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E6A329]"></textarea>

            <button type="submit" disabled={loading}
              className="w-full bg-[#E6A329] hover:bg-yellow-600 text-white py-3 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2">
              {loading ? <><Loader2 size={16} className="animate-spin" /> Sending...</> : "Book Appointment"}
            </button>

            <button type="button" onClick={handleWhatsApp}
              className="w-full border-2 border-green-500 text-green-600 py-3 rounded-lg text-sm font-medium hover:bg-green-50 transition">
              Book via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
