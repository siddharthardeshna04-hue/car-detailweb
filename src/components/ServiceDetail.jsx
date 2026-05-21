import { useParams, Link } from 'react-router-dom';

export default function ServiceDetail() {
  // 1. Grab the dynamic ID from the URL (e.g., "paint-protection-film")
  const { id } = useParams();

  // 2. Our mini database of service information
  // 2. Our complete database of all 10 services
  const serviceDB = {
    'paint-protection-film': {
      title: 'Paint Protection Film (PPF)',
      subtitle: 'The Ultimate Invisible Shield. (5Y, 7Y & 10Y)',
      description: 'Preserve your vehicle’s factory finish with our premium TPU Paint Protection Film. Engineered to absorb impacts from rock chips, road debris, and scratches, our PPF features advanced self-healing technology. We offer 5-year, 7-year, and 10-year warranty films to suit your specific protection needs and budget.',
      benefits: ['5, 7, and 10-Year TPU warranty options', 'Self-healing technology for minor scratches', 'Extreme high-gloss clarity and zero orange peel', 'Ultimate protection against rock chips & debris'],
    },
    'ceramic-graphene-coating': {
      title: 'Ceramic & Graphene Coating',
      subtitle: 'Unmatched Gloss & Hydrophobics.',
      description: 'Lock in the perfect shine and make maintenance a breeze. Our industry-leading 9H and 10H ceramic coatings bond with your clear coat to create a hardened sacrificial layer, offering extreme water beading and deep, glass-like reflections.',
      benefits: ['9H & 10H hardness levels', 'Extreme water beading and dirt repellency', 'Protection against bird drops, UV rays & sap', 'Years of guaranteed durability'],
    },
    'full-body-painting': {
      title: 'Full Body Painting',
      subtitle: 'Flawless Factory-Finish Restoration.',
      description: 'Whether you want a complete color change or need to restore faded, peeling paint, our state-of-the-art paint booth and computerized color matching ensure a flawless, factory-grade finish using premium automotive paints.',
      benefits: ['Computerized OEM color matching', 'Premium clear coats for maximum UV protection', 'Dust-free professional paint booth', 'Complete color change options available'],
    },
    'paint-correction': {
      title: 'Paint Correction',
      subtitle: 'Erase Swirls, Scratches, and Imperfections.',
      description: 'Also known as compounding and polishing, this meticulous process safely removes micro-scratches, swirl marks, oxidation, and holograms from your clear coat, restoring a mirror-like finish to your vehicle.',
      benefits: ['Removes up to 95% of clear coat defects', 'Restores deep, rich color to faded paint', 'Multi-stage machine compounding and polishing', 'Essential preparation before applying Ceramic Coating'],
    },
    'interior-detailing': {
      title: 'Interior Detailing',
      subtitle: 'Deep Cleaning & Odor Eradication.',
      description: 'We go far beyond a standard vacuum. Our deep interior revival includes steam cleaning, hot water extraction for carpets, specialized leather treatment, and ozone generators to permanently eliminate bacteria and odors.',
      benefits: ['Deep steam cleaning and sanitization', 'Stain extraction for seats and carpets', 'Premium leather conditioning and UV protection', 'Ozone treatment for permanent odor removal'],
    },
    'performance-tuning': {
      title: 'Performance Tuning',
      subtitle: 'Unlock Your Engine’s True Potential.',
      description: 'Enhance your driving experience with our professional ECU remapping and performance tuning. We optimize your engine parameters to safely increase horsepower, torque, and throttle response.',
      benefits: ['Custom ECU remapping', 'Increased horsepower and torque', 'Sharper throttle response', 'Optimized fuel efficiency'],
    },
    'premium-wash': {
      title: 'Premium Wash',
      subtitle: 'The Ultimate Safe-Wash Methodology.',
      description: 'Say goodbye to the swirl marks caused by automated car washes. Our premium wash uses a two-bucket method, pH-neutral snow foam, and ultra-soft microfiber drying towels to ensure a 100% scratch-free wash.',
      benefits: ['Thick pH-neutral snow foam pre-wash', 'Scratch-free two-bucket hand wash', 'Wheel faces and barrels deep cleaned', 'Touchless air drying and plush microfiber wipe down'],
    },
    'denting-restoration': {
      title: 'Denting & Restoration',
      subtitle: 'Precision Bodywork & Dent Removal.',
      description: 'From minor door dings to major panel damage, our expert technicians use advanced tools and Paintless Dent Repair (PDR) techniques whenever possible to restore your vehicle’s body to its original shape.',
      benefits: ['Paintless Dent Repair (PDR) for minor dings', 'Advanced spot-welding and pulling techniques', 'Seamless panel gap alignment', 'Rust treatment and prevention'],
    },
    'general-service': {
      title: 'General Service',
      subtitle: 'Comprehensive Mechanical Maintenance.',
      description: 'Keep your vehicle running as smooth as it looks. We provide comprehensive mechanical servicing, including oil changes, filter replacements, fluid flushes, and full multi-point vehicle inspections.',
      benefits: ['Premium synthetic engine oil changes', 'Multi-point safety and mechanical inspection', 'OEM-grade filter and fluid replacements', 'Brake pad and rotor diagnostics'],
    },
    'vehicle-alignment': {
      title: 'Vehicle Alignment',
      subtitle: 'Laser-Precision Wheel Alignment.',
      description: 'Ensure even tire wear, better fuel economy, and precise handling with our computerized 3D laser wheel alignment. We adjust your camber, caster, and toe exactly to factory specifications.',
      benefits: ['Advanced 3D computerized laser alignment', 'Corrects pulling and uneven steering', 'Maximizes tire lifespan', 'Suspension health check included'],
    }
  };

  // 3. Logic to handle services that aren't fully filled out in the DB yet
  // This takes a URL like "interior-detailing" and turns it into "INTERIOR DETAILING"
  const formattedTitle = id ? id.replace(/-/g, ' ').toUpperCase() : 'OUR SERVICE';
  
  const service = serviceDB[id] || {
    title: formattedTitle,
    subtitle: 'Premium Automotive Mastery.',
    description: 'Detailed information for this specific service is currently being updated by our team. We utilize industry-leading techniques and premium products to deliver flawless results. Please contact us directly for a custom quote and a complete breakdown of our process.',
    benefits: ['Premium quality products', 'Expert artisan application', '100% Satisfaction guaranteed', 'Customized to your vehicle'],
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-zinc-950 text-white">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Breadcrumb Navigation */}
        <div className="mb-12 text-sm text-zinc-500 font-medium tracking-wide uppercase">
          <Link to="/" className="hover:text-red-600 transition-colors">Home</Link> 
          <span className="mx-2">/</span> 
          <Link to="/#services" className="hover:text-red-600 transition-colors">Services</Link>
          <span className="mx-2">/</span> 
          <span className="text-zinc-300">{service.title}</span>
        </div>

        {/* Header Section */}
        <div className="mb-12 border-b border-zinc-800 pb-12">
          <div className="flex items-center gap-6 mb-4">
            <div className="h-0.75 w-12 bg-red-600"></div>
            <h3 className="text-red-600 font-bold uppercase tracking-[0.4em] text-sm md:text-base">
              Service Details
            </h3>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-4">
            {service.title}
          </h1>
          <h2 className="text-xl md:text-2xl text-zinc-400 font-medium">
            {service.subtitle}
          </h2>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="md:col-span-2 space-y-6 text-zinc-300 leading-relaxed text-lg">
            <p>{service.description}</p>
            
            <h4 className="text-white font-bold uppercase tracking-wider text-xl pt-6 mb-4">Key Benefits</h4>
            <ul className="space-y-3">
              {service.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-red-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Sidebar */}
          <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 h-fit">
            <h4 className="text-xl font-bold uppercase text-white mb-4">Ready for Perfection?</h4>
            <p className="text-zinc-400 text-sm mb-6">Book this service today or request a custom consultation for your vehicle.</p>
            
            <div className="space-y-4">
              <Link to="/#contact">
                <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded uppercase tracking-wider transition-colors shadow-[0_0_15px_rgba(220,38,38,0.3)]">
                  Book This Service
                </button>
              </Link>
              <Link to="/packages">
                <button className="w-full bg-zinc-950 border border-zinc-700 hover:border-white text-white font-bold py-3 px-4 rounded uppercase tracking-wider transition-colors">
                  View Packages
                </button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}