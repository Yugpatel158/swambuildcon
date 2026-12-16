import { useEffect, useState } from "react";
import { FiZoomIn, FiX } from "react-icons/fi";

const photos = [
  {
    id: 1,
    image: "/Images/swam symphony/swam-symphony-cover.jpg",
    title: "Swam Symphony Elevation",
  },
  {
    id: 2,
    image: "/Images/swam symphony/Swam symphony  Dhruvin sir _page-0004.jpg",
    title: "Swam Symphony Entrance",
  },
  {
    id: 3,
    image: "/Images/swam symphony/Swam symphony  Dhruvin sir _page-0005.jpg",
    title: "Swam Symphony Balcony",
  },
  {
    id: 4,
    image: "/Images/SignteImages/1.jpeg",
    title: "Signet Living Space",
  },
  {
    id: 5,
    image: "/Images/SignteImages/2.jpeg",
    title: "Signet Contemporary Hall",
  },
  {
    id: 6,
    image: "/Images/swam Hights/shypram-hights-cover.jpg",
    title: "Shypram Heights Perspective",
  },
  {
    id: 7,
    image: "/Img/Shypram HightsDHRUVIN SIR_page-0010.jpg",
    title: "Living & Dining Architecture",
  },
  {
    id: 8,
    image: "/Img/Shypram HightsDHRUVIN SIR_page-0011.jpg",
    title: "Signature Master Suite",
  },
  {
    id: 9,
    image: "/Img/Swam symphony  Dhruvin sir_page-0008.jpg",
    title: "Serene Exterior Greenery",
  },
  {
    id: 10,
    image: "/Img/Swam symphony  Dhruvin sir_page-0009.jpg",
    title: "Curated Clubhouse Amenities",
  },
  {
    id: 11,
    image: "/Img/Shypram HightsDHRUVIN SIR_page-0014.jpg",
    title: "Panoramic Balcony Experience",
  },
];

const ViewsMediaPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [lightboxImage, setLightboxImage] = useState(null);

  return (
    <div className="bg-navy-950 min-h-screen pt-20 sm:pt-28 pb-16 sm:pb-24 text-white">
      {/* Hero Header */}
      <section className="relative py-12 sm:py-20 lg:py-24 bg-gradient-to-b from-navy-900 to-navy-950 border-b border-navy-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            data-aos="fade-up"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-gold-400 mb-3"
          >
            <span className="w-6 h-[2px] bg-gold-400" />
            MEDIA &amp; VISUALS
            <span className="w-6 h-[2px] bg-gold-400" />
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="150"
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight mb-4"
          >
            Views &amp;{" "}
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400">
              Architectural Gallery
            </span>
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="250"
            className="text-slate-300 font-light text-base sm:text-lg max-w-2xl mx-auto"
          >
            Explore the visual identity, craftsmanship, and spatial grandeur that define every
            SWAM residential and commercial development.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {photos.map((item, index) => (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 120}
              onClick={() => setLightboxImage(item)}
              className="group relative h-64 sm:h-72 lg:h-80 rounded-2xl overflow-hidden bg-navy-900 border border-navy-800 hover:border-gold-500/40 shadow-xl cursor-pointer transition-all duration-300 hover:-translate-y-1.5"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Hover Zoom Icon & Title */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="flex justify-end">
                  <div className="w-10 h-10 rounded-full bg-navy-950/90 border border-gold-500/30 text-gold-400 flex items-center justify-center transform sm:translate-y-2 opacity-90 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-[transform,opacity] duration-250">
                    <FiZoomIn className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-semibold tracking-widest uppercase text-gold-400 block mb-1">
                    SWAM ARCHITECTURE
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-gold-200 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-8"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="swam-icon-btn absolute top-3 right-3 sm:top-6 sm:right-6 w-10 h-10 sm:w-11 sm:h-11 z-50"
            aria-label="Close image modal"
          >
            <FiX className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <div
            className="relative max-w-5xl max-h-[85vh] w-full rounded-2xl overflow-hidden border border-navy-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage.image}
              alt={lightboxImage.title}
              className="w-full h-full max-h-[75vh] sm:max-h-[80vh] object-contain bg-navy-950"
            />
            <div className="p-4 bg-navy-900/90 text-center">
              <h4 className="text-white font-semibold text-base">{lightboxImage.title}</h4>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewsMediaPage;
