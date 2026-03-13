import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { fetchGallery } from "../utils/api";

const staticImages = [
  { _id: "1", imageUrl: "/gallery1.jpg", category: "bridal" },
  { _id: "2", imageUrl: "/gallery2.jpg", category: "party" },
  { _id: "3", imageUrl: "/gallery3.jpg", category: "engagement" },
  { _id: "4", imageUrl: "/gallery4.jpg", category: "mehendi" },
  { _id: "5", imageUrl: "/gallery5.jpg", category: "hair", title: "Signature Transformation" },
  { _id: "6", imageUrl: "/gallery6.jpg", category: "skin" },
  { _id: "7", imageUrl: "/gallery7.jpg", category: "bridal" },
  { _id: "8", imageUrl: "/gallery8.jpg", category: "party" },
  { _id: "9", imageUrl: "/gallery9.jpg", category: "party" },
  { _id: "10", imageUrl: "/gallery10.jpg", category: "bridal" },
  { _id: "11", imageUrl: "/gallery11.jpg", category: "bridal" },
  { _id: "12", imageUrl: "/gallery12.jpg", category: "bridal" },
];

const filters = [
  { label: "All Looks", value: "all" },
  { label: "Bridal", value: "bridal" },
  { label: "Engagement", value: "engagement" },
  { label: "Party", value: "party" },
  { label: "Mehendi", value: "mehendi" },
  { label: "Hair", value: "hair" },
  { label: "Skin", value: "skin" },
];

export default function Gallery() {
  const [active, setActive] = useState("all");
  const [allImages, setAllImages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch ALL images once on load
  useEffect(() => {
    fetchGallery()
      .then((data) => setAllImages(data.length > 0 ? data : staticImages))
      .catch(() => setAllImages(staticImages))
      .finally(() => setLoading(false));
  }, []);

  // Filter locally — no extra API call needed
  const filtered =
    active === "all"
      ? allImages
      : allImages.filter((img) => img.category === active);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="px-6 mx-auto max-w-7xl">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center">
          <div>
            <h2 className="text-3xl text-gray-900 font-heading">Our Work Gallery</h2>
            <p className="max-w-md mt-2 text-sm text-gray-600">
              Browse through our portfolio of breathtaking transformations.
              We let our work speak for itself.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 mt-6 md:mt-0">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActive(f.value)}
                className={`px-4 py-2 text-sm rounded-full border transition ${
                  active === f.value
                    ? "bg-gold text-white border-gold"
                    : "bg-white text-gray-600 border-gray-300 hover:border-gold hover:text-gold"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="flex justify-center mt-16">
            <Loader2 className="animate-spin text-gold" size={36} />
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-16 text-center text-gray-400">
            <p className="text-lg">No images in this category yet.</p>
          </div>
        ) : (
          <div className="grid gap-6 mt-12 md:grid-cols-4">
            {filtered.map((img) => (
              <div
                key={img._id}
                className="relative overflow-hidden cursor-pointer rounded-2xl group"
              >
                <img
                  src={img.imageUrl}
                  alt={img.title || "Gallery"}
                  className="w-full h-[300px] object-cover rounded-2xl group-hover:scale-105 transition duration-500"
                />
                {img.title && (
                  <span className="absolute px-3 py-1 text-xs text-white rounded-full top-4 left-4 bg-gold">
                    {img.title}
                  </span>
                )}
                {/* Category Badge */}
                <div className="absolute bottom-0 left-0 right-0 p-4 transition duration-300 opacity-0 bg-gradient-to-t from-black/50 to-transparent group-hover:opacity-100">
                  <p className="text-xs text-white capitalize">{img.category}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Image Count */}
        {!loading && (
          <p className="mt-8 text-sm text-center text-gray-400">
            Showing {filtered.length} of {allImages.length} photos
          </p>
        )}

      </div>
    </section>
  );
}


// import { useState, useEffect } from "react";
// import { Loader2 } from "lucide-react";
// import { fetchGallery } from "../utils/api";

// const BASE_URL = import.meta.env.VITE_API_URL
//   ? import.meta.env.VITE_API_URL.replace("/api", "")
//   : "http://localhost:5000";

// const staticImages = [
//   { _id: "1", imageUrl: "/gallery1.jpg", category: "bridal" },
//   { _id: "2", imageUrl: "/gallery2.jpg", category: "bridal" },
//   { _id: "3", imageUrl: "/gallery3.jpg", category: "bridal" },
//   { _id: "4", imageUrl: "/gallery4.jpg", category: "bridal" },
//   { _id: "5", imageUrl: "/gallery5.jpg", category: "bridal", title: "Signature Transformation" },
//   { _id: "6", imageUrl: "/gallery6.jpg", category: "bridal" },
//   { _id: "7", imageUrl: "/gallery7.jpg", category: "bridal" },
//   { _id: "8", imageUrl: "/gallery8.jpg", category: "party" },
//   { _id: "9", imageUrl: "/gallery9.jpg", category: "party" },
//   { _id: "10", imageUrl: "/gallery10.jpg", category: "party" },
//   { _id: "11", imageUrl: "/gallery11.jpg", category: "bridal" },
//   { _id: "12", imageUrl: "/gallery12.jpg", category: "bridal" },
// ];

// const filters = [
//   { label: "All Looks", value: "" },
//   { label: "Bridal", value: "bridal" },
//   { label: "Engagement", value: "engagement" },
//   { label: "Party", value: "party" },
//   { label: "Mehendi", value: "mehendi" },
// ];

// const resolveUrl = (url) => {
//   if (!url) return "";
//   if (url.startsWith("http")) return url;
//   if (url.startsWith("/uploads")) return `http://localhost:5000${url}`;
//   return url; // already like /gallery1.jpg → served by Vite from public folder
// };

// export default function Gallery() {
//   const [active, setActive] = useState("");
//   const [images, setImages] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     setLoading(true);
//     fetchGallery(active)
//       .then((data) => setImages(data.length > 0 ? data : staticImages))
//       .catch(() => setImages(staticImages))
//       .finally(() => setLoading(false));
//   }, [active]);

//   return (
//     <section id="gallery" className="py-24 bg-white">
//       <div className="px-6 mx-auto max-w-7xl">

//         <div className="flex flex-col md:flex-row md:justify-between md:items-center">
//           <div>
//             <h2 className="text-3xl text-gray-900 font-heading">Our Work Gallery</h2>
//             <p className="max-w-md mt-2 text-sm text-gray-600">
//               Browse through our portfolio of breathtaking transformations. We let our work speak for itself.
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-3 mt-6 md:mt-0">
//             {filters.map((f) => (
//               <button
//                 key={f.value}
//                 onClick={() => setActive(f.value)}
//                 className={`px-4 py-2 text-sm rounded-full border transition ${
//                   active === f.value
//                     ? "bg-gold text-white border-gold"
//                     : "bg-white text-gray-600 border-gray-300"
//                 }`}
//               >
//                 {f.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         {loading ? (
//           <div className="flex justify-center mt-16">
//             <Loader2 className="animate-spin text-gold" size={36} />
//           </div>
//         ) : (
//           <div className="grid gap-6 mt-12 md:grid-cols-4">
//             {images.map((img) => (
//               <div key={img._id} className="relative overflow-hidden rounded-2xl group">
//                 <img
//                   src={resolveUrl(img.imageUrl)}
//                   alt={img.title || "Gallery"}
//                   className="w-full h-[300px] object-cover rounded-2xl group-hover:scale-105 transition duration-500"
//                 />
//                 {img.title && (
//                   <span className="absolute px-3 py-1 text-xs text-white rounded-full top-4 left-4 bg-gold">
//                     {img.title}
//                   </span>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
