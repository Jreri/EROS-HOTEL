import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Users, Bed } from "lucide-react";
import { RoomData } from "@/data/roomData";

const Rooms = () => {
  const rooms = Object.entries(RoomData).map(([id, room]) => ({
    id,
    ...room,
    image: room.images[0],
  }));

  return (
    <Layout>
      <div className="py-20">
        {/* Header */}
        <div className="container mx-auto px-4 text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-4 sm:mb-6">
            Rooms & <span className="text-luxury-gradient">Suites</span>
          </h1>
          <p className="text-lg sm:text-xl text-silver max-w-2xl mx-auto px-2">
            Choose from our carefully designed rooms and suites, each offering comfort, luxury, and exceptional service.
          </p>
        </div>

        {/* Rooms Grid */}
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {rooms.map((room, index) => (
              <div
                key={room.id}
                className="card-luxury fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-video mb-4 sm:mb-6 rounded-xl overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl sm:text-2xl font-playfair font-semibold pr-2">{room.name}</h3>
                    <div className="text-right flex-shrink-0">
                      <div className="text-lg sm:text-2xl font-bold text-luxury-gold">{room.price}</div>
                      <div className="text-xs sm:text-sm text-silver">per night</div>
                    </div>
                  </div>
                  
                  <p className="text-sm sm:text-base text-silver">{room.description}</p>
                  
                  <div className="flex items-center space-x-3 sm:space-x-4 text-xs sm:text-sm text-silver">
                    <div className="flex items-center space-x-1">
                      <Users className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span>{room.capacity}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Bed className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="truncate">{room.bedType}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {room.amenities.slice(0, 3).map((amenity) => (
                      <span
                        key={amenity}
                        className="px-2 sm:px-3 py-1 bg-pearl text-xs font-medium rounded-full"
                      >
                        {amenity}
                      </span>
                    ))}
                    {room.amenities.length > 3 && (
                      <span className="px-2 sm:px-3 py-1 bg-luxury-gold-light text-luxury-gold text-xs font-medium rounded-full">
                        +{room.amenities.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 pt-3 sm:pt-4">
                    <Link
                      to={`/room/${room.id}`}
                      className="flex-1 text-center py-3 text-sm sm:text-base border border-luxury-gold text-luxury-gold font-medium rounded-xl hover:bg-luxury-gold hover:text-luxury-gold-foreground transition-all duration-300"
                    >
                      View Details
                    </Link>
                    {/* <button className="flex-1 btn-luxury text-sm sm:text-base px-4 py-3">
                      Book Now
                    </button> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Rooms;