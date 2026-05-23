import { CheckCircle2, Star, Wifi, ShieldCheck, Coffee, Zap, Info, Clock, AlertTriangle } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function Library() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Helmet>
        <title>Premium Study Library | Krishna Academy</title>
        <meta name="description" content="Experience a fully air-conditioned, silent reading room with high-speed Wi-Fi and individual charging ports. Join Krishna Library today." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-navy text-white min-h-[60vh] flex items-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] opacity-20 bg-cover bg-center mix-blend-luminosity"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold tracking-tight mb-6">
            A Sanctuary for <span className="text-orange">Deep Focus</span>.
          </h1>
          <p className="text-lg md:text-xl text-gray-300 font-medium max-w-2xl mx-auto">
            Step away from distractions. Our premium reading room provides the silence, comfort, and facilities you need to crack the toughest exams.
          </p>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-24 bg-white relative">
        <div className="absolute top-0 left-0 w-full h-full bg-navy/5 transform -skew-y-2 origin-left -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-orange font-bold tracking-wider uppercase mb-3">Join The Community</h2>
            <h3 className="text-3xl md:text-5xl font-heading font-extrabold text-navy">Library Membership Plans</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Monthly Plan */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all">
              <h4 className="text-xl font-bold text-navy mb-2">Monthly Pass</h4>
              <p className="text-gray-500 text-sm mb-6">Perfect for short-term preparation</p>
              <div className="mb-8">
                <span className="text-4xl font-extrabold text-navy">₹500</span>
                <span className="text-gray-500">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-orange" /> <span className="text-gray-700 text-sm">Flexible Seating</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-orange" /> <span className="text-gray-700 text-sm">Free Wi-Fi (1 Dev)</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-orange" /> <span className="text-gray-700 text-sm">Standard AC Room</span></li>
              </ul>
              <button className="w-full bg-gray-100 hover:bg-gray-200 text-navy font-bold py-3 rounded-xl transition-colors">Select Plan</button>
            </div>

            {/* Quarterly Plan - Best Value */}
            <div className="bg-navy rounded-3xl p-8 border border-navy shadow-2xl relative transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-orange to-[#e67d2b] text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase shadow-lg">
                <Star className="h-3 w-3 inline-block mr-1 pb-0.5" /> Most Popular
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Quarterly Pass</h4>
              <p className="text-gray-400 text-sm mb-6">Ideal for board & comp. exams</p>
              <div className="mb-8">
                <span className="text-4xl font-extrabold text-white">₹700</span>
                <span className="text-gray-400">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-orange" /> <span className="text-gray-300 text-sm">Reserved Desk Option</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-orange" /> <span className="text-gray-300 text-sm">High-Speed Wi-Fi (2 Dev)</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-orange" /> <span className="text-gray-300 text-sm">Premium AC Room</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-orange" /> <span className="text-gray-300 text-sm">Locker Facility (Subsidized)</span></li>
              </ul>
              <button className="w-full bg-gradient-to-r from-orange to-[#e67d2b] hover:from-[#e67d2b] hover:to-orange text-white font-bold py-3 rounded-xl transition-all shadow-lg">Select Plan</button>
            </div>

            {/* Annual Plan */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all">
              <h4 className="text-xl font-bold text-navy mb-2">Annual Pass</h4>
              <p className="text-gray-500 text-sm mb-6">Serious aspirant commitment</p>
              <div className="mb-8">
                <span className="text-4xl font-extrabold text-navy">₹2,000</span>
                <span className="text-gray-500">/3 months</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-orange" /> <span className="text-gray-700 text-sm">Fixed Personal Cabin</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-orange" /> <span className="text-gray-700 text-sm">Unlimited High-Speed Wi-Fi</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-orange" /> <span className="text-gray-700 text-sm">Free Dedicated Locker</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-orange" /> <span className="text-gray-700 text-sm">Free Weekly Mock Tests</span></li>
              </ul>
              <button className="w-full bg-gray-100 hover:bg-gray-200 text-navy font-bold py-3 rounded-xl transition-colors">Select Plan</button>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities & Features */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-navy">World-Class Facilities</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Info, title: "Custom Study Desks", desc: "Spacious individual desks with side partitions to prevent peripheral distractions." },
              { icon: Zap, title: "Individual Sockets", desc: "Every desk is equipped with a universal charging socket for laptops and phones." },
              { icon: Wifi, title: "High-Speed Internet", desc: "Uninterrupted fiber-optic Wi-Fi, perfect for attending live classes." },
              { icon: ShieldCheck, title: "CCTV Surveillance", desc: "24/7 security cameras monitoring the premises for complete safety of students and belongings." },
              { icon: Coffee, title: "Cafeteria Area", desc: "A dedicated break area with pure RO drinking water and a coffee machine." },
              { icon: CheckCircle2, title: "Fully Air-Conditioned", desc: "Maintains optimal temperature during all seasons to ensure maximum comfort." }
            ].map((facility, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex gap-4 items-start">
                <div className="bg-orange/10 p-3 rounded-xl text-orange shrink-0">
                  <facility.icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-navy text-lg mb-2">{facility.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{facility.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery (Masonry Grid Simulation) */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-navy">Take a Tour</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]">
            <div className="md:col-span-2 md:row-span-2 relative rounded-2xl overflow-hidden group">
               <img src="https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Main Reading Room" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                 <h4 className="text-white font-bold text-xl">Main Reading Room</h4>
               </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden group">
               <img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Individual Desks" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="relative rounded-2xl overflow-hidden group">
               <img src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Reference Books Section" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </div>
        </div>
      </section>

      {/* Rules & Timings */}
      <section className="py-24 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            
            {/* Rules */}
            <div>
              <h3 className="text-3xl font-heading font-bold mb-8 flex items-center gap-3">
                <AlertTriangle className="text-orange" /> Guidelines
              </h3>
              <ul className="space-y-4">
                {[
                  "Absolute silence must be maintained in the reading halls.",
                  "Food and colored beverages are strictly prohibited at the desks (Water only).",
                  "Mobiles must be kept on silent mode at all times.",
                  "Seat reservation is only permitted for Annual/Quarterly pass holders.",
                  "Management is not responsible for lost personal items unless locked in lockers.",
                  "Entry requires a valid ID/Membership card."
                ].map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="bg-orange/20 p-1 rounded mt-0.5"><CheckCircle2 className="h-4 w-4 text-orange" /></div>
                    <span className="text-gray-300 text-sm leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Timings */}
            <div>
              <h3 className="text-3xl font-heading font-bold mb-8 flex items-center gap-3">
                <Clock className="text-orange" /> Operating Hours
              </h3>
              <div className="bg-gradient-to-br from-[#09192e] to-[#040c17] rounded-3xl p-8 border border-white/10 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="text-gray-400 font-semibold uppercase tracking-wider text-sm">Monday - Saturday</span>
                    <span className="text-xl font-bold text-white">6:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="text-gray-400 font-semibold uppercase tracking-wider text-sm">Sunday</span>
                    <span className="text-xl font-bold text-white">8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center pb-2">
                    <span className="text-gray-400 font-semibold uppercase tracking-wider text-sm">National Holidays</span>
                    <span className="text-md font-bold text-orange">Closed</span>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-white/10 text-center">
                  <p className="text-sm text-gray-400 mb-4">Need early access or late night shifts?</p>
                  <button className="text-orange hover:text-white font-bold transition-colors underline">Contact Administration</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      
    </div>
  );
}

