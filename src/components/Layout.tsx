import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, MapPin, Facebook, Instagram, MessageCircle } from "lucide-react";
import MobileMenu from "./MobileMenu";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/rooms", label: "Rooms" },
    { path: "/amenities", label: "Amenities" },
    { path: "/gallery", label: "Gallery" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="bg-charcoal text-charcoal-foreground py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center space-x-2">
            <Phone className="h-4 w-4" />
            <span className="text-sm font-medium">Call us: 0908 449 9999</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-background border-b border-border shadow-soft sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="text-3xl font-playfair font-bold text-luxury-gradient">
                Eros Hotel
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-medium transition-colors duration-300 ${
                    isActive(link.path)
                      ? "text-luxury-gold"
                      : "text-foreground hover:text-luxury-gold"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/rooms"
                className="btn-luxury"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden">
              <MobileMenu />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-charcoal text-charcoal-foreground">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Hotel Info */}
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-playfair font-bold text-luxury-gold mb-4">
                Eros Hotel
              </h3>
              <p className="text-silver mb-4">
                Comfort, Luxury & Style Redefined
              </p>
              <div className="flex items-center space-x-2 mb-2">
                <Phone className="h-4 w-4 text-luxury-gold" />
                <span>0908 449 9999</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-luxury-gold" />
                <span>Premium Location, City Center</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-luxury-gold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-silver hover:text-luxury-gold transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/policies"
                    className="text-silver hover:text-luxury-gold transition-colors duration-300"
                  >
                    Policies
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-semibold text-luxury-gold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-silver hover:text-luxury-gold transition-colors duration-300"
                >
                  <Facebook className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  className="text-silver hover:text-luxury-gold transition-colors duration-300"
                >
                  <Instagram className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  className="text-silver hover:text-luxury-gold transition-colors duration-300"
                >
                  <MessageCircle className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-charcoal-light mt-8 pt-8 text-center text-silver">
            <p>
              © 2024 Eros Hotel. All rights reserved. |{" "}
              <Link
                to="/developer"
                className="text-luxury-gold hover:text-luxury-gold-dark transition-colors duration-300"
              >
                Developed by Ched Dev
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;