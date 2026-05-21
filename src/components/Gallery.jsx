import React from "react";
import polishimg from "../assets/bfeaftpolish.png";
import coatimg from "../assets/bfraftcoat.png";
import ppfimg from "../assets/bfraftrppf.png";
import interiorimg from "../assets/bfraftinterior.png";
import imgdent from "../assets/dent.png";
import imgpaint from "../assets/fullpaint.png";

export default function Gallery() {
  const galleryImages = [
    { url: polishimg, alt: "Before and After Paint Polishing" },
    { url: coatimg, alt: "Water beading after Ceramic Coating" },
    { url: ppfimg, alt: "PPF Installation" },
    { url: interiorimg, alt: "Before and After Interior Detailing" },
    { url: imgdent, alt: "Before and After Denting & Restoration" },
    { url: imgpaint, alt: "Before and After Full Body Painting" },
  ];

  return (
    <section id="gallery" className="py-24 px-4 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-6 mb-4">
            <div className="h-0.75 w-12 bg-red-600"></div>
            <h3 className="text-red-600 font-bold uppercase tracking-[0.4em] text-xl md:text-2xl">
              Work Gallery
            </h3>
            <div className="h-0.75 w-12 bg-red-600"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-tight">
            Reflections of <span className="text-red-600">Perfection.</span>
          </h2>
          <div className="h-1 w-20 bg-zinc-800 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div key={index} className="relative aspect-4/3 rounded-2xl overflow-hidden border border-zinc-800 group shadow-lg hover:shadow-red-950/20 transition-all duration-300">
              <img
                src={image.url}
                alt={image.alt}
                loading="lazy" /* FIX: Added lazy loading to eliminate lag */
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}