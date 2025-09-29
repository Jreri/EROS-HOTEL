import Layout from "@/components/Layout";
import { useState } from "react";

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Photos" },
    { id: "rooms", name: "Rooms & Suites" },
    { id: "dining", name: "Dining" },
    { id: "amenities", name: "Amenities" },
    { id: "events", name: "Events" },
  ];

  const photos = [
    { id: 1, category: "rooms", src: "/placeholder.svg", alt: "Presidential Suite" },
    { id: 2, category: "amenities", src: "/placeholder.svg", alt: "Swimming Pool" },
    { id: 3, category: "dining", src: "/placeholder.svg", alt: "Restaurant" },
    { id: 4, category: "rooms", src: "/placeholder.svg", alt: "Deluxe Room" },
    { id: 5, category: "amenities", src: "/placeholder.svg", alt: "Fitness Center" },
    { id: 6, category: "events", src: "/placeholder.svg", alt: "Conference Hall" },
    { id: 7, category: "dining", src: "/placeholder.svg", alt: "Bar Lounge" },
    { id: 8, category: "rooms", src: "/placeholder.svg", alt: "Executive Room" },
    { id: 9, category: "amenities", src: "/placeholder.svg", alt: "Spa" },
    { id: 10, category: "events", src: "/placeholder.svg", alt: "Ballroom" },
    { id: 11, category: "dining", src: "/placeholder.svg", alt: "Private Dining" },
    { id: 12, category: "rooms", src: "/placeholder.svg", alt: "Classic Room" },
  ];

  const filteredPhotos = selectedCategory === "all" 
    ? photos 
    : photos.filter(photo => photo.category === selectedCategory);

  return (
    <Layout>
      <div className="py-20">
        {/* Header */}
        <div className="container mx-auto px-4 text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-4 sm:mb-6">
            Hotel <span className="text-luxury-gradient">Gallery</span>
          </h1>
          <p className="text-lg sm:text-xl text-silver max-w-2xl mx-auto px-2">
            Explore our elegant spaces and luxurious amenities through our photo gallery.
          </p>
        </div>

        {/* Category Filter */}
        <div className="container mx-auto px-4 mb-8 sm:mb-12">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-3 sm:px-6 py-2 sm:py-3 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-luxury-gold text-luxury-gold-foreground shadow-luxury"
                    : "bg-pearl text-foreground hover:bg-luxury-gold-light hover:text-luxury-gold"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Photo Grid */}
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {filteredPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className="group relative aspect-square rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4">
                    <h3 className="text-white font-medium text-sm sm:text-lg">
                      {photo.alt}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="container mx-auto px-4 mt-16 sm:mt-20">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-playfair font-bold mb-4 sm:mb-6">
              Experience It <span className="text-luxury-gradient">Yourself</span>
            </h2>
            <p className="text-lg sm:text-xl text-silver mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              Book your stay and discover the luxury and elegance that makes Eros Hotel special.
            </p>
            <button className="btn-luxury text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Gallery;