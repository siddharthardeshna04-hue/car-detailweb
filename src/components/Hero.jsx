import { Link } from 'react-router-dom'; // 1. Added React Router import
import carimage1 from '../assets/bgimg1.png'; 
import carimage2 from '../assets/bgimg2.png';
import carimage3 from '../assets/bgimg3.png';

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      
      {/* Background Image Grid */}
      <div className="absolute inset-0 z-0 grid grid-cols-1 sm:grid-cols-3">
        {/* Left Image */}
        <div 
          className="h-full w-full bg-cover bg-center bg-no-repeat border-r border-zinc-800/30"
          style={{ backgroundImage: `url(${carimage1})` }}
        ></div>
        
        {/* Middle Image (Hidden on tiny mobile screens so they don't squish) */}
        <div 
          className="hidden sm:block h-full w-full bg-cover bg-center bg-no-repeat border-r border-zinc-800/30"
          style={{ backgroundImage: `url(${carimage2})` }}
        ></div>
        
        {/* Right Image */}
        <div 
          className="hidden sm:block h-full w-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${carimage3})` }}
        ></div>
      </div>

      {/* The Dark Overlay */}
      <div className="absolute inset-0 z-0 bg-zinc-950/60"></div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        <h1 className="text-5xl md:text-7xl lg:text-6xl font-bold mb-6 uppercase tracking-tight text-white drop-shadow-lg">
          Driven by Passion <br />
          <span className="text-zinc-400">Mastered by Professionals</span>
        </h1>
        
        <p className="text-lg md:text-lg text-zinc-350 mb-10 max-w-2xl mx-auto font-medium drop-shadow-md">
          Premium automotive detailing, ceramic coating, and paint correction. 
          We bring the gloss back to your investment using industry-leading techniques.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          
          {/* 2. Converted to Link pointing to Packages */}
          <Link 
            to="/packages" 
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded font-bold transition-colors uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(220,38,38,0.4)] text-center"
          >
            View Packages
          </Link>
          
          {/* 3. Converted to Link pointing to Gallery anchor */}
          <Link 
            to="/#gallery" 
            className="bg-zinc-900/50 border-2 border-zinc-700 hover:border-white text-white px-8 py-4 rounded font-bold transition-colors uppercase tracking-wider text-sm backdrop-blur-sm text-center"
          >
            Our Gallery
          </Link>
          
        </div>
      </div>
      
    </div>
  );
}