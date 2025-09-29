import Layout from "@/components/Layout";
import { Award, Heart, Globe, Shield } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Exceptional Service",
      description: "We provide personalized service that exceeds expectations, ensuring every guest feels valued and cared for.",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Luxury Standards",
      description: "Our commitment to luxury and quality is reflected in every detail, from our rooms to our amenities.",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Prime Location",
      description: "Strategically located in the heart of the city, offering easy access to business and leisure destinations.",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Safety & Security",
      description: "Your safety and security are our top priorities, with 24/7 security and modern safety systems.",
    },
  ];

  return (
    <Layout>
      <div className="py-20">
        {/* Header */}
        <div className="container mx-auto px-4 text-center mb-16">
          <h1 className="text-5xl font-playfair font-bold mb-6">
            About <span className="text-luxury-gradient">Eros Hotel</span>
          </h1>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Where comfort meets luxury, and every stay becomes an unforgettable experience.
          </p>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Text Content */}
            <div>
              <h2 className="text-4xl font-playfair font-bold mb-6">
                Comfort, Luxury & Style <span className="text-luxury-gradient">Redefined</span>
              </h2>
              <div className="space-y-6 text-silver text-lg leading-relaxed">
                <p>
                  Eros Hotel combines comfort, luxury, and top-notch hospitality to create an exceptional experience for every guest. Whether you're traveling for business or leisure, our rooms and suites are designed to give you a relaxing and memorable stay.
                </p>
                <p>
                  With modern amenities, personalized service, and a prime location, we make every stay unforgettable. Our commitment to excellence is evident in every detail, from our elegantly appointed rooms to our world-class facilities.
                </p>
                <p>
                  At Eros Hotel, we believe that hospitality is an art form. Our dedicated team works tirelessly to ensure that your experience with us exceeds your expectations, creating memories that will last a lifetime.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img
                  src="/placeholder.svg"
                  alt="Eros Hotel Lobby"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-luxury-gold rounded-2xl flex items-center justify-center">
                <div className="text-center text-luxury-gold-foreground">
                  <div className="text-3xl font-bold">5★</div>
                  <div className="text-sm font-medium">Luxury Hotel</div>
                </div>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-20">
            <h2 className="text-4xl font-playfair font-bold text-center mb-12">
              Our <span className="text-luxury-gradient">Values</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="text-center fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 bg-luxury-gold-light rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <div className="text-luxury-gold">
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-playfair font-semibold mb-3">
                    {value.title}
                  </h3>
                  <p className="text-silver">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="bg-gradient-to-r from-luxury-gold to-luxury-gold-dark rounded-3xl p-12 text-center">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-bold text-luxury-gold-foreground mb-2">150+</div>
                <div className="text-luxury-gold-foreground/80">Luxury Rooms</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-luxury-gold-foreground mb-2">24/7</div>
                <div className="text-luxury-gold-foreground/80">Premium Service</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-luxury-gold-foreground mb-2">5★</div>
                <div className="text-luxury-gold-foreground/80">Guest Rating</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-luxury-gold-foreground mb-2">10K+</div>
                <div className="text-luxury-gold-foreground/80">Happy Guests</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;