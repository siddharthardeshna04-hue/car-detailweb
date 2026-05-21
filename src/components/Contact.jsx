export default function Contact() {
  return (
    <div id ="contact" className="pt-24 pb-16 min-h-screen bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">
            Get In <span className="text-red-600">Touch.</span>
          </h2>
          <div className="h-1 w-20 bg-red-600 mx-auto mt-6"></div>
          <p className="mt-4 text-zinc-400">Book an appointment or request a custom quote.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Contact Information */}
          <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800">
            <h3 className="text-2xl font-bold uppercase mb-6 border-b border-zinc-800 pb-4">Studio Details</h3>
            
            <div className="space-y-6 text-zinc-300">
              <div>
                <strong className="block text-white uppercase tracking-wider text-sm mb-1">Location</strong>
                <p>shop no 4,victoria bliss, Himalayamall road</p>
                <p>Bhavnagar, Gujarat 360002</p>
              </div>
              
              <div>
                <strong className="block text-white uppercase tracking-wider text-sm mb-1">Phone</strong>
                <p>+91 9510211465</p>
              </div>
              
              <div>
                <strong className="block text-white uppercase tracking-wider text-sm mb-1">Email</strong>
                <p>siddharthardeshna04@gmail.com</p>
              </div>
              
              <div>
                <strong className="block text-white uppercase tracking-wider text-sm mb-1">Working Hours</strong>
                <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800">
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1">Full Name</label>
                <input type="text" className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:outline-none focus:border-red-600 transition-colors" placeholder="John Doe" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1">Phone Number</label>
                <input type="tel" className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:outline-none focus:border-red-600 transition-colors" placeholder="+91 XXXXX XXXXX" />
              </div>
              
             <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1">Service Interested In</label>
                {/* Added defaultValue="" to force the "Select" option to show first */}
                <select defaultValue="" className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:outline-none focus:border-red-600 transition-colors">
                  <option value="" disabled>Select a service...</option>
                  <option value="PPF">Paint Protection Film</option>
                  <option value="Ceramic">Ceramic & Graphene Coating</option>
                  <option value="Painting">Full Body Painting</option>
                  <option value="Correction">Paint Correction</option>
                  <option value="Interior">Interior Detailing</option>
                  <option value="Tuning">Performance Tuning</option>
                  <option value="Wash">Premium Wash</option>
                  <option value="Denting">Denting & Restoration</option>
                  <option value="General">General Service</option>
                  <option value="Alignment">Vehicle Alignment</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1">Message</label>
                <textarea rows="4" className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:outline-none focus:border-red-600 transition-colors" placeholder="Tell us about your vehicle..."></textarea>
              </div>
              
              <button type="button" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded uppercase tracking-wider transition-colors mt-2">
                Submit Request
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}