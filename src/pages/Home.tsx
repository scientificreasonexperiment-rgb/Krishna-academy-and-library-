import { BookOpen, MapPin, Users, Lightbulb, Coffee, Wifi, ShieldCheck, ArrowRight, Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Krishna Academy & Library | Best Coaching & Study Space</title>
        <meta name="description" content="Join Krishna Academy & Library for premium coaching and a peaceful, fully-equipped study environment. Prepare for school, boards, and competitive exams." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative -mt-16 pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-r from-navy to-[#15345E] text-white min-h-[90vh] flex items-center">
        {/* Abstract Background Design */}
        <div className="absolute inset-0 overflow-hidden">
           <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/4"></div>
           <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/4"></div>
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] opacity-10 bg-cover bg-center mix-blend-luminosity"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <div className="inline-block px-3 py-1 bg-orange text-navy text-xs font-bold rounded mb-4 uppercase tracking-widest">
                Admissions Open 2025-2026
              </div>
              <h1 className="text-5xl lg:text-7xl font-heading font-extrabold tracking-tight mb-6 leading-[1.1]">
                Empowering Minds, <br/>
                <span className="text-orange">Achieving Excellence.</span>
              </h1>
              <p className="text-lg text-slate-300 mb-8 font-medium max-w-md leading-relaxed">
                The ultimate destination for focused coaching and high-performance study library environments.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="bg-orange text-navy px-6 py-3 rounded-full font-bold hover:shadow-[0_0_20px_rgba(255,140,50,0.4)] transition-all flex items-center justify-center gap-2 group hover:-translate-y-1">
                  Enroll in Coaching
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/library" className="border-2 border-white/30 text-white px-6 py-3 rounded-full font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2 group hover:-translate-y-1">
                  Book a Library Desk
                </Link>
              </div>
              
              <div className="mt-10 flex items-center gap-6 text-sm font-medium text-gray-400">
                <div className="flex -space-x-3">
                   {[1, 2, 3, 4].map((i) => (
                     <div key={i} className="w-10 h-10 rounded-full border-2 border-navy overflow-hidden bg-gray-200">
                       <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Student" className="w-full h-full object-cover" />
                     </div>
                   ))}
                </div>
                <p>Join <span className="text-white font-bold">500+</span> successful students this year.</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/5 rounded-full border border-white/10"></div>
              <div className="absolute top-12 -right-4 w-64 p-4 bg-white rounded-2xl shadow-2xl flex items-center gap-4 z-10">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Latest Selection</div>
                  <div className="text-sm font-bold text-navy">98.4% Score in IIT-JEE</div>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Students studying" className="w-full h-auto object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-8 left-4 w-56 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl text-white">
                <div className="text-2xl font-bold mb-1">24/7</div>
                <div className="text-xs uppercase tracking-widest opacity-70">Safe Library Access</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Banner */}
      <div className="bg-orange py-4 px-4 text-center">
        <p className="text-white font-bold text-lg md:text-xl flex items-center justify-center gap-3 flex-wrap">
          <span className="bg-white text-orange text-xs px-2 py-1 rounded uppercase tracking-wider font-extrabold animation-pulse">Festive Offer</span>
          Enroll now and get 20% off on Annual Library Memberships + Free Foundation Material! 
          <Link to="/courses" className="underline whitespace-nowrap">View Offers</Link>
        </p>
      </div>

      {/* Coaching Services Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-orange font-bold tracking-wider uppercase mb-3">Our Academic Edge</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-extrabold text-navy leading-tight">
              Comprehensive Coaching Services
            </h3>
            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              We provide expert guidance across various boards and competitive exams, ensuring conceptual clarity and academic excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "School Foundation (VI-X)", desc: "Build strong fundamentals in Science, Maths, and English with interactive learning.", icon: BookOpen },
              { title: "Board Exams (XI-XII)", desc: "Specialized batches for Commerce, Science, and Arts to maximize your board percentage.", icon: Users },
              { title: "Competitive Exams", desc: "Targeted preparation for CUET, CA Foundation, JEE, NEET, and SSC basics.", icon: Lightbulb }
            ].map((service, idx) => (
              <div key={idx} className="bg-white border-t-4 border-t-navy border border-slate-100 p-8 rounded-3xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-navy mb-6 group-hover:bg-orange transition-colors">
                  <service.icon className="h-6 w-6" />
                </div>
                <h4 className="text-xl font-bold text-navy mb-2 font-heading">{service.title}</h4>
                <p className="text-slate-600 text-sm mb-6">{service.desc}</p>
                <Link to="/courses" className="text-navy font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  Explore Courses <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Library Features Section */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-navy/5 transform skew-x-[-15deg] translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <h2 className="text-orange font-bold tracking-wider uppercase mb-3">Silent Zone</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-extrabold text-navy leading-tight mb-6">
                A Premium Library <br/>Built for Deep Work
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Distraction-free, state-of-the-art reading rooms designed to maximize your productivity. Whether you're preparing for UPSC, CA, or University exams, find your focus here.
              </p>
              
              <ul className="grid sm:grid-cols-2 gap-6 mb-10">
                {[
                  { label: "Fully Air-Conditioned", icon: ShieldCheck },
                  { label: "High-Speed Wi-Fi", icon: Wifi },
                  { label: "Ergonomic Seating", icon: Users },
                  { label: "CCTV Security", icon: ShieldCheck },
                  { label: "Cafeteria & Coffee", icon: Coffee },
                  { label: "Reference Books", icon: BookOpen }
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl border border-slate-100 shadow-sm border-l-4 border-l-orange">
                    <div className="text-orange shrink-0">
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <span className="font-bold text-sm text-navy">{feature.label}</span>
                  </li>
                ))}
              </ul>
              
              <Link to="/library" className="bg-navy hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all inline-flex items-center gap-2">
                View Membership Plans
              </Link>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 translate-y-8">
                <img src="https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Library Desk" className="w-full h-64 object-cover rounded-2xl shadow-lg" />
                <img src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Books" className="w-full h-48 object-cover rounded-2xl shadow-lg" />
              </div>
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Study Environment" className="w-full h-48 object-cover rounded-2xl shadow-lg" />
                <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Students writing" className="w-full h-64 object-cover rounded-2xl shadow-lg" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust & Social Proof Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 divide-x divide-slate-200 border-y border-slate-200 py-10">
            {[
              { num: "500+", label: "Active Students" },
              { num: "95%", label: "Success Rate" },
              { num: "50+", label: "Expert Faculty" },
              { num: "24/7", label: "Library Access" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center px-4">
                <p className="text-3xl md:text-4xl font-heading font-extrabold text-navy mb-2">{stat.num}</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-navy leading-tight">
               Don't just take our word for it
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Priya Sharma", role: "CBSE 12th Topper", text: "The coaching at Krishna Academy completely transformed my approach to Mathematics. The library was my second home during boards." },
              { name: "Rahul Verma", role: "CA Foundation Aspirant", text: "Finding a peaceful place to study in this city is hard. The AC reading room here is phenomenal, and the Wi-Fi never drops." },
              { name: "Neha Gupta", role: "CUET Scholar", text: "The mock tests and individual attention from teachers helped me crack CUET with a 99 percentile. Highly recommended!" }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-gray-50 rounded-3xl p-8 relative">
                <Quote className="h-12 w-12 text-navy/5 absolute top-6 right-6" />
                <div className="flex text-orange mb-4">
                  {[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 fill-current" />)}
                </div>
                <p className="text-gray-700 leading-relaxed mb-8 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-navy rounded-full text-white flex items-center justify-center font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-navy">{testimonial.name}</h5>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Bottom CTA Map Placeholder */}
      <section className="py-20 bg-navy text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">Ready to start your journey?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Visit us today for a free counseling session and take a tour of our premium library facilities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-orange hover:bg-orange-hover text-white px-8 py-4 rounded-xl font-semibold text-lg transition-transform hover:-translate-y-1">
              Visit Campus
            </Link>
            <a href="tel:+916387042789" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-transform hover:-translate-y-1 flex items-center justify-center gap-2">
              <MapPin className="h-5 w-5" /> Get Directions
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

