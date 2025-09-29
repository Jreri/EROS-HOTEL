import Layout from "@/components/Layout";
import { ArrowRight, Star, Users, Calendar, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-hotel-exterior.jpg";
import lobbyImage from "@/assets/hero-hotel-lobby.jpg";
import poolImage from "@/assets/hotel-pool.jpg";
import suiteImage from "@/assets/presidential-suite.jpg";
import { Link } from "react-router-dom";
import BookingForm from "@/components/BookingForm";

const Index = () => {
  const features = [
    {
      icon: <Star className="h-8 w-8" />,
      title: "5-Star Luxury",
      description: "Experience world-class service and premium amenities"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "24/7 Concierge",
      description: "Personal assistance available around the clock"
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Flexible Booking",
      description: "Easy reservations with free cancellation"
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Prime Location",
      description: "Heart of the city with easy access to attractions"
    }
  ];

  const testimonials = [
    {
      name: "Amina O.",
      date: "Aug 12, 2025",
      content: "Exceptional stay. Friendly staff and beautiful pool.",
      rating: 5
    },
    {
      name: "Daniel K.",
      date: "Jul 3, 2025", 
      content: "Great value and quiet rooms. Breakfast was excellent.",
      rating: 4
    },
    {
      name: "Sarah M.",
      date: "Jun 28, 2025",
      content: "Luxurious suite and quick check-in. Will return!",
      rating: 5
    },
    {
      name: "Michael L.",
      date: "May 9, 2025",
      content: "Comfortable bed, good location. Service could be faster.",
      rating: 4
    },
    {
      name: "Grace N.",
      date: "Apr 14, 2025",
      content: "Perfect for business trips — fast WiFi and helpful staff.",
      rating: 5
    },
    {
      name: "Tunde R.",
      date: "Mar 21, 2025",
      content: "Fantastic food and clean rooms. Parking was easy.",
      rating: 4
    }
  ];

  const scrollToBooking = () => {
    const element = document.getElementById('booking-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-bold mb-6 fade-in-up leading-tight">
            ✨ <span className="block">Experience Timeless Luxury</span>
            <span className="text-luxury-gradient">at Eros Hotel</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 fade-in-up text-luxury-gold font-medium" style={{ animationDelay: '0.2s' }}>
            "Comfort, Style & Hospitality — Redefined."
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center fade-in-up" style={{ animationDelay: '0.4s' }}>
            <button 
              onClick={scrollToBooking}
              className="btn-luxury text-lg px-10 py-5 transition-all duration-300 transform hover:scale-105"
            >
              Book Now
            </button>
            <Link 
              to="/rooms"
              className="btn-outline-luxury text-white border-white hover:bg-white hover:text-charcoal text-lg px-10 py-5 transition-all duration-300 transform hover:translate-y-[-2px]"
            >
              Explore Rooms
            </Link>
          </div>
          <div className="flex justify-center mt-8 fade-in-up" style={{ animationDelay: '0.6s' }}>
            <ArrowRight className="h-8 w-8 text-white rotate-90 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-background to-pearl">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-playfair font-bold mb-6">
              Why Choose <span className="text-luxury-gradient">Eros Hotel</span>
            </h2>
            <p className="text-xl text-silver max-w-2xl mx-auto">
              Experience unparalleled luxury and service in the heart of the city
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-luxury-gold-light rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <div className="text-luxury-gold">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-playfair font-semibold mb-3">
                  {feature.title}
                </h3>
                <p className="text-silver">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-playfair font-bold mb-6">
              Luxury <span className="text-luxury-gradient">Accommodations</span>
            </h2>
            <p className="text-xl text-silver max-w-2xl mx-auto">
              From classic elegance to presidential luxury, find your perfect sanctuary
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="card-luxury">
                <h3 className="text-2xl font-playfair font-bold mb-3">Presidential Suite</h3>
                <p className="text-silver mb-4">
                  Experience the pinnacle of luxury in our presidential suite featuring panoramic city views, 
                  private dining, and exclusive butler service.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-luxury-gold">₦300,000/night</span>
                  <Link to="/rooms" className="btn-luxury">
                    View All Rooms
                  </Link>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square rounded-xl overflow-hidden">
                  <img 
                    src={lobbyImage} 
                    alt="Hotel Lobby" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                  />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden">
                  <img 
                    src={poolImage} 
                    alt="Swimming Pool" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                  />
                </div>
              </div>
            </div>
            
            <div className="aspect-video lg:aspect-square rounded-2xl overflow-hidden">
              <img 
                src={suiteImage} 
                alt="Presidential Suite" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
              />
            </div>
          </div>
        </div>
      </section>

      Booking Section
      <section id="booking-section" className="py-20 bg-gradient-to-r from-charcoal to-charcoal-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-playfair font-bold text-charcoal-foreground mb-6">
              Book Your <span className="text-luxury-gradient">Perfect Stay</span>
            </h2>
            <p className="text-xl text-silver max-w-2xl mx-auto">
              Reserve your luxury experience with just a few clicks
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className="card-luxury">
              <BookingForm compact={true} />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-playfair font-bold mb-6">
              Guest <span className="text-luxury-gradient">Reviews</span>
            </h2>
            <p className="text-xl text-silver max-w-2xl mx-auto">
              Hear what our guests say about their exceptional experiences
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="card-luxury text-center fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 ${i < testimonial.rating ? 'text-luxury-gold fill-current' : 'text-silver'}`} 
                    />
                  ))}
                </div>
                <p className="text-silver mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-silver">{testimonial.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-luxury-gold to-luxury-gold-dark">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-playfair font-bold text-luxury-gold-foreground mb-6">
            Ready for Luxury?
          </h2>
          <p className="text-xl text-luxury-gold-foreground/80 mb-8 max-w-2xl mx-auto">
            Contact us directly for personalized service and exclusive offers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:09084499999"
              className="btn-elegant"
            >
              Call: 0908 449 9999
            </a>
            <Link 
              to="/contact"
              className="btn-outline-luxury text-luxury-gold-foreground border-luxury-gold-foreground hover:bg-luxury-gold-foreground hover:text-luxury-gold"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;