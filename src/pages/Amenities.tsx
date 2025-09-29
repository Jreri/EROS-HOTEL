import Layout from "@/components/Layout";
import { Waves, Dumbbell, UtensilsCrossed, Wine, Wifi, Clock, Car, Users } from "lucide-react";

const Amenities = () => {
  const amenities = [
    {
      icon: <Waves className="h-12 w-12" />,
      title: "Swimming Pool",
      description: "Infinity pool with city skyline views, open 24/7 with poolside service and premium loungers.",
    },
    {
      icon: <Dumbbell className="h-12 w-12" />,
      title: "Fitness Center",
      description: "State-of-the-art gym with modern equipment, personal trainers, and 24-hour access for guests.",
    },
    {
      icon: <UtensilsCrossed className="h-12 w-12" />,
      title: "Restaurant & Lounge",
      description: "Fine dining restaurant featuring international cuisine and elegant lounge area with live entertainment.",
    },
    {
      icon: <Wine className="h-12 w-12" />,
      title: "Premium Bar",
      description: "Sophisticated cocktail bar with premium spirits, wine selection, and expert mixologists.",
    },
    {
      icon: <Wifi className="h-12 w-12" />,
      title: "Free High-Speed WiFi",
      description: "Complimentary high-speed internet access throughout the hotel, perfect for business and leisure.",
    },
    {
      icon: <Clock className="h-12 w-12" />,
      title: "24/7 Room Service",
      description: "Round-the-clock room service with extensive menu options delivered to your room.",
    },
    {
      icon: <Car className="h-12 w-12" />,
      title: "Valet Parking",
      description: "Secure valet parking service with professional staff taking care of your vehicle.",
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: "Conference Facilities",
      description: "Modern meeting rooms and event halls equipped with latest technology for business events.",
    },
  ];

  return (
    <Layout>
      <div className="py-20">
        {/* Header */}
        <div className="container mx-auto px-4 text-center mb-16">
          <h1 className="text-5xl font-playfair font-bold mb-6">
            Hotel <span className="text-luxury-gradient">Amenities</span>
          </h1>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Experience luxury and convenience with our world-class facilities designed to make your stay exceptional.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {amenities.map((amenity, index) => (
              <div
                key={index}
                className="card-luxury text-center group hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-luxury-gold group-hover:text-luxury-gold-dark transition-colors duration-300 mb-4 flex justify-center">
                  {amenity.icon}
                </div>
                <h3 className="text-xl font-playfair font-semibold mb-3">
                  {amenity.title}
                </h3>
                <p className="text-silver">
                  {amenity.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="container mx-auto px-4 mt-20">
          <div className="bg-gradient-to-r from-charcoal to-charcoal-light rounded-3xl p-12 text-center">
            <h2 className="text-4xl font-playfair font-bold text-charcoal-foreground mb-6">
              Ready to Experience Luxury?
            </h2>
            <p className="text-xl text-silver mb-8 max-w-2xl mx-auto">
              Book your stay at Eros Hotel and enjoy all our premium amenities and exceptional service.
            </p>
            <button className="btn-luxury">
              Book Your Stay Now
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Amenities;