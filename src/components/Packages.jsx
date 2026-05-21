import { Link } from "react-router-dom";

export default function Packages() {
  const packages = [
    {
      title: "Ceramic Standard",
      price: "₹14,999",
      duration: "1-Year Warranty",
      features: [
        "Exterior Foam Wash & Clay Bar",
        "1-Step Paint Correction",
        "1 Layer 9H Ceramic Coating",
        "Wheel Faces Coated",
        "Exterior Plastics UV Protected",
      ],
      popular: false,
    },
    {
      title: "Ceramic Mastery",
      price: "₹24,999",
      duration: "3-Year Warranty",
      features: [
        "Intensive Wash & Decontamination",
        "2-Step Paint Correction",
        "2 Layers 10H Ceramic Coating",
        "Wheels-Off Complete Coating",
        "Glass & Trim Ceramic Coating",
        "Complimentary Interior Deep Clean",
      ],
      popular: true,
    },
    {
      title: "Premium PPF (TPU)",
      price: "₹55,000",
      duration: "5, 7 & 10-Year Options",
      features: [
        "5-Year TPU: Starting at ₹55,000",
        "7-Year TPU: Starting at ₹75,000",
        "10-Year TPU: Starting at ₹95,000",
        "Full Protection for Painted Parts",
        "Self-Healing TPU Technology",
        "Extreme High-Gloss Finish",
        "Stain & Yellowing Resistant",
        "Protection from Rock Chips",
        "Basic Ceramic on Plastic Parts",
      ],
      popular: false,
    },
  ];

  return (
    <div
      id="packages"
      className="pt-24 pb-16 min-h-screen bg-zinc-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-6 mb-4">
            <div className="h-0.75 w-12 bg-red-600"></div>
            <h3 className="text-red-600 font-bold uppercase tracking-[0.4em] text-xl">
              Pricing Plans
            </h3>
            <div className="h-0.75 w-12 bg-red-600"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">
            Choose Your <span className="text-red-600">Protection.</span>
          </h2>
          <div className="h-1 w-20 bg-zinc-800 mx-auto mt-6"></div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-zinc-900 rounded-2xl p-8 border flex flex-col ${
                pkg.popular
                  ? "border-red-600 shadow-[0_0_30px_rgba(220,38,38,0.15)] md:-translate-y-4"
                  : "border-zinc-800"
              }`}
            >
              {/* "Most Popular" Badge */}
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold uppercase mb-2">{pkg.title}</h3>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-bold text-red-600">
                  {pkg.price}
                </span>
                <span className="text-zinc-400 text-sm">/ starting</span>
              </div>
              <p className="text-zinc-400 text-sm mb-8 pb-8 border-b border-zinc-800">
                {pkg.duration}
              </p>

              <ul className="space-y-4 mb-8 flex-1">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-red-600 shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-zinc-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link to="/#contact">
                <button
                  className={`w-full py-3 rounded font-bold uppercase tracking-wider text-sm transition-colors ${
                    pkg.popular
                      ? "bg-red-600 hover:bg-red-700 text-white"
                      : "bg-zinc-800 hover:bg-zinc-700 text-white"
                  }`}
                >
                  Select Package
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
