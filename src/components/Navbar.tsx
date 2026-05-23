import { Menu, X, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'AI Assessment', path: '/assessment' },
    { name: 'Courses', path: '/courses' },
    { name: 'Library', path: '/library' },
    { name: 'Contact', path: '/contact' },
  ];

  const bgColor = location.pathname === '/assessment' ? 'bg-navy/95' : 'bg-white';
  const textColor = location.pathname === '/assessment' ? 'text-white' : 'text-navy';
  const logoColor = location.pathname === '/assessment' ? 'text-white' : 'text-navy';
  const hoverColor = location.pathname === '/assessment' ? 'hover:text-orange' : 'hover:text-orange';
  
  // Scrolled state
  const [scrolled, setScrolled] = useState(false);
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setScrolled(window.scrollY > 20);
    });
  }

  const navClass = `fixed w-full z-50 transition-all duration-300 ${
    scrolled ? 'shadow-md ' + bgColor : 'bg-transparent py-4'
  } ${location.pathname !== '/' && location.pathname !== '/assessment' ? 'shadow-sm ' + bgColor : ''}`;

  const realBgColor = scrolled || location.pathname !== '/' ? bgColor : 'bg-transparent';
  const realTextColor = scrolled || location.pathname !== '/' ? textColor : (location.pathname === '/' || location.pathname === '/assessment' ? 'text-white' : 'text-navy');
  const realLogoColor = scrolled || location.pathname !== '/' ? logoColor : 'text-white';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || location.pathname !== '/' ? 'shadow-md bg-navy text-white py-2' : 'bg-transparent text-white py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange rounded-lg flex items-center justify-center font-bold text-lg text-navy">
              K
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl leading-tight">KRISHNA ACADEMY</span>
              <span className="text-[10px] tracking-widest font-light opacity-80 leading-tight uppercase">& LIBRARY</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-medium text-sm transition-colors hover:text-orange uppercase tracking-wider ${location.pathname === link.path ? 'text-orange font-bold' : ''}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="bg-orange hover:shadow-[0_0_20px_rgba(255,140,50,0.4)] text-navy px-6 py-2.5 rounded-full font-bold transition-all">
              Enroll Today
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-current hover:text-orange transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-xl absolute w-full left-0 border-t border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  location.pathname === link.path
                    ? 'text-orange bg-orange/10'
                    : 'text-navy hover:text-orange hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4">
               <Link 
                 to="/contact" 
                 onClick={() => setIsOpen(false)}
                 className="block text-center bg-orange hover:bg-orange-hover text-white px-6 py-3 rounded-xl font-medium"
               >
                Enroll Today
               </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
