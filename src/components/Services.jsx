// 1. ADDED THIS IMPORT RIGHT HERE
import { Link } from "react-router-dom";

import ppfimage from "../assets/ppf.png";
import coatingimage from "../assets/Ceramic.png";
import paintingimage from "../assets/bodypaint.png";
import srsimage from "../assets/srsimg.png";
import interiorimg from "../assets/interiorclean.png";
import tuneimg from "../assets/tuningimg.png";
import washimg from "../assets/premiumwash.png";
import dentingimg from "../assets/cardenting.png";
import generalimg from "../assets/generalserv.png";
import alignmentimg from "../assets/alignment.png";

const ServiceCard = ({ title, image }) => {
  // Convert "Paint Protection Film" to "paint-protection-film"
  const slug = title.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-");

  return (
    <Link to={`/service/${slug}`} className="block">
      <div className="bg-zinc-900 rounded-2xl p-4 flex flex-col group cursor-pointer hover:bg-zinc-800 transition-colors duration-300 border border-zinc-800 hover:border-zinc-700 h-full">
        <div className="w-full aspect-square rounded-xl overflow-hidden mb-4 relative">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent"></div>
        </div>
        <div className="flex justify-between items-start mt-2">
          <h3 className="text-white font-bold text-lg leading-snug pr-4 uppercase tracking-tight">
            {title}
          </h3>
          <svg
            className="w-5 h-5 text-red-500 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300 shrink-0 mt-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M17 7h-7m7 0v7m0-7L7 17"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
};

export default function Services() {
  const servicesData = [
    { title: "Paint Protection Film", image: ppfimage },
    { title: "Ceramic & Graphene Coating", image: coatingimage },
    { title: "Full Body Painting", image: paintingimage },
    { title: "Paint Correction", image: srsimage },
    { title: "Interior Detailing", image: interiorimg },
    { title: "Performance Tuning", image: tuneimg },
    { title: "Premium Wash", image: washimg },
    { title: "Denting & Restoration", image: dentingimg },
    { title: "General Service", image: generalimg },
    { title: "Vehicle Alignment", image: alignmentimg },
  ];

  return (
    <section
      id="services"
      className="py-24 px-4 bg-zinc-950 border-t border-zinc-900"
    >
      <div className="max-w-7xl mx-auto">
        {" "}
        {/* Note: Changed max-w-350 to max-w-7xl to fix a standard Tailwind class */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-6 mb-4">
            <div className="h-0.75 w-12 bg-red-600"></div>
            <h3 className="text-red-600 font-bold uppercase tracking-[0.4em] text-xl md:text-2xl">
              Our Services
            </h3>
            <div className="h-0.75 w-12 bg-red-600"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-tight">
            Premium Automotive <span className="text-red-600">Mastery.</span>
          </h2>
          <div className="h-1 w-20 bg-zinc-800 mx-auto mt-6"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
