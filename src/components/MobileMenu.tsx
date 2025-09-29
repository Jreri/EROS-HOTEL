import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/rooms", label: "Rooms" },
    { path: "/amenities", label: "Amenities" },
    { path: "/gallery", label: "Gallery" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
    { path: "/policies", label: "Policies" },
    { path: "/developer", label: "Developer" },
  ];

  const scrollToBooking = () => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      window.location.href = '/#booking-section';
    } else {
      const element = document.getElementById('booking-section');
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden p-3 rounded-lg hover:bg-accent transition-colors duration-200 touch-manipulation"
        aria-label="Toggle mobile menu"
      >
        {isOpen ? (
          <X className="h-7 w-7 text-foreground" />
        ) : (
          <Menu className="h-7 w-7 text-foreground" />
        )}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Background overlay */}
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Menu panel */}
          <div className="fixed right-0 top-0 h-full w-80 max-w-[85vw] bg-background border-l border-border shadow-2xl animate-slide-in-right">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="text-2xl font-playfair font-bold text-luxury-gradient">
                  Eros Hotel
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-accent transition-colors duration-200"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Quick Book CTA */}
              <div className="p-6 border-b border-border">
                <button
                  onClick={scrollToBooking}
                  className="w-full btn-luxury text-center py-4 text-base font-medium touch-manipulation"
                >
                  Quick Book Now
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex-1 overflow-y-auto">
                <nav className="p-6">
                  <ul className="space-y-3">
                    {navLinks.map((link) => (
                      <li key={link.path}>
                        <Link
                          to={link.path}
                          onClick={handleLinkClick}
                          className={`block py-4 px-5 rounded-xl font-medium text-base transition-all duration-300 touch-manipulation ${
                            isActive(link.path)
                              ? "bg-luxury-gold-light text-luxury-gold font-semibold"
                              : "text-foreground hover:bg-accent hover:text-luxury-gold"
                          }`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* Contact Info */}
              <div className="p-6 border-t border-border bg-pearl">
                <a 
                  href="tel:09084499999"
                  className="flex items-center space-x-3 text-foreground hover:text-luxury-gold transition-colors duration-300 touch-manipulation"
                  onClick={handleLinkClick}
                >
                  <Phone className="h-5 w-5 flex-shrink-0" />
                  <span className="font-medium text-base">0908 449 9999</span>
                </a>
                <p className="text-sm text-silver mt-3">
                  Tap to call for instant assistance
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileMenu;