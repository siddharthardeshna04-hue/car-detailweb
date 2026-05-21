import { useState } from 'react';
import carimage6 from '../assets/image6.png'; 

export default function About() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="about" className="py-24 px-4 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        
        {/* CENTERED HEADER SECTION */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-6 mb-4">
            <div className="h-0.75 w-12 bg-red-600"></div>
            {/* H3 is now larger and more prominent (text-xl to 2xl) */}
            <h3 className="text-red-600 font-bold uppercase tracking-[0.4em] text-xl md:text-2xl">
              About Our Studio
            </h3>
            <div className="h-0.75 w-12 bg-red-600"></div>
          </div>
          
          {/* H2 is now slightly smaller (text-3xl to 5xl) for better balance */}
          <h2 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-tight">
            More Than Just <span className="text-red-600">A Wash.</span>
          </h2>
          <div className="h-1 w-20 bg-zinc-800 mx-auto mt-6"></div>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Image Setup */}
          <div className="relative h-80 lg:h-125 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(220,38,38,0.15)] border border-zinc-800">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
              style={{ backgroundImage: `url(${carimage6})` }}
            ></div>
            <div className="absolute inset-0 bg-linear-to-t from-zinc-950/60 via-transparent to-transparent"></div>
          </div>

          {/* Right Side: Text & Story */}
          <div className="flex flex-col">
            <div className="text-zinc-400 space-y-6 text-lg font-medium leading-relaxed">
              <p className="text-white text-xl font-semibold italic border-l-4 border-red-600 pl-6 py-2 bg-zinc-900/30 rounded-r-lg">
                "Every vehicle that enters our bay is treated with the exact same obsessive precision as our own personal builds."
              </p>
              
              <p>
                We aren't just another volume-based detailing shop. We are automotive enthusiasts dedicated to the art of perfection. Our journey started from a pure passion for the drive and a realization that true detailing requires more than just soap—it requires an artisan's touch.
              </p>
              
              {isExpanded && (
                <div className="space-y-6 pt-2 animate-in fade-in slide-in-from-top-4 duration-500">
                  <p>
                    We understand clear coats, chemical reactions, and meticulous correction techniques. Today, we use only the highest-grade ceramic coatings and pH-neutral chemicals to ensure your investment remains flawless.
                  </p>
                  <p>
                    Whether it is a daily commuter or a weekend track car, we deliver that absolute showroom standard every single time. We don't just clean cars; we preserve automotive history.
                  </p>
                </div>
              )}
            </div>

            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-8 self-start text-red-500 hover:text-red-400 font-bold uppercase tracking-wider text-sm flex items-center gap-2 transition-colors border-b-2 border-red-500/30 hover:border-red-500 pb-1"
            >
              {isExpanded ? 'Show Less' : 'Read Our Full Mission'}
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}