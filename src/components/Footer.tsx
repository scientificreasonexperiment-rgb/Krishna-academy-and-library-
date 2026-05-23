import { BookOpen, Mail, MapPin, Phone, ArrowRight, Facebook, Instagram, Youtube, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-100 text-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-orange rounded-lg flex items-center justify-center font-bold text-lg text-navy">
                K
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-tight text-navy">KRISHNA ACADEMY</span>
                <span className="text-[10px] tracking-widest font-light opacity-80 leading-tight uppercase text-navy">& LIBRARY</span>
              </div>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed">
              Empowering students with top-tier coaching and a world-class study environment. Your journey to academic excellence begins here.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-orange hover:text-navy transition-all">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-orange hover:text-navy transition-all">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-orange hover:text-navy transition-all">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-orange hover:text-navy transition-all">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6 border-b border-slate-100 pb-2 inline-block text-navy">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'AI Assessment', path: '/assessment' },
                { name: 'About Us', path: '/about' },
                { name: 'Success Stories', path: '/success' },
                { name: 'Contact Us', path: '/contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-slate-500 hover:text-orange transition-colors flex items-center gap-2 text-sm group">
                    <ArrowRight className="h-3 w-3 text-orange opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6 border-b border-slate-100 pb-2 inline-block text-navy">Our Courses</h3>
            <ul className="space-y-3">
              {[
                'School Coaching (6th - 10th)',
                'Board Exams (11th - 12th)',
                'Foundation Courses',
                'Competitive Exams',
                'Library Membership'
              ].map((course) => (
                <li key={course}>
                  <Link to="/courses" className="text-slate-500 hover:text-orange transition-colors flex items-center gap-2 text-sm group">
                    <ArrowRight className="h-3 w-3 text-orange opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {course}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6 border-b border-slate-100 pb-2 inline-block text-navy">Contact Us</h3>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start gap-3 text-sm text-slate-500">
                <MapPin className="h-5 w-5 text-orange shrink-0 mt-0.5" />
                <span>Sidhauli mahmoodabad chauraha dinanath school</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-500">
                <Phone className="h-5 w-5 text-orange shrink-0" />
                <span>+91 63870 42789</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-500">
                <Mail className="h-5 w-5 text-orange shrink-0" />
                <span>info@krishnaacademy.com</span>
              </li>
            </ul>
            
            <form className="mt-6" onSubmit={(e) => e.preventDefault()}>
              <p className="text-sm text-slate-500 mb-3">Subscribe to our newsletter</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Enter email address" 
                  className="bg-slate-50 border border-slate-200 rounded-l-md px-4 py-2 text-sm w-full focus:outline-none focus:border-orange text-slate-800"
                />
                <button type="submit" className="bg-orange hover:bg-orange-hover text-navy px-4 py-2 rounded-r-md transition-colors">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-slate-100 text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold flex flex-col md:flex-row justify-between items-center gap-4">
          <p>
            © {currentYear} KRISHNA ACADEMY AND LIBRARY. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <p className="flex items-center gap-2 text-navy">
              DESIGNED FOR FUTURE ACHIEVERS
            </p>
            <span className="cursor-pointer hover:text-orange">Terms of Service</span>
            <span className="cursor-pointer hover:text-orange">Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
