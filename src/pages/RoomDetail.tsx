import Layout from "@/components/Layout";
import { useParams, Link } from "react-router-dom";
import { Users, Bed, Clock } from "lucide-react";
import { RoomData } from "../data/roomData";

import BookingForm from "@/components/BookingForm";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";

const RoomDetail = () => {
  const { roomId } = useParams();

  const room = RoomData[roomId as string];

  if (!room) {
    return (
      <Layout>
        <div className="py-20 text-center">
          <h1 className="text-4xl font-playfair font-bold mb-4">Room Not Found</h1>
          <p className="text-silver">The room you're looking for doesn't exist.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="py-20">
        <div className="container mx-auto px-4">
          {/* Breadcrumb Navigation */}
          <div className="mb-6 sm:mb-8">
            <Breadcrumb>
              <BreadcrumbList className="text-sm sm:text-base">
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link 
                      to="/" 
                      className="text-silver hover:text-luxury-gold transition-colors duration-200 font-medium"
                    >
                      Home
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-silver/60" />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link 
                      to="/rooms" 
                      className="text-silver hover:text-luxury-gold transition-colors duration-200 font-medium"
                    >
                      Rooms
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-silver/60" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-luxury-gold font-semibold">
                    {room.name}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Header */}
          <div className="mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-3 sm:mb-4">
              {room.name}
            </h1>
            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 md:space-x-6 text-silver">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-sm sm:text-base">{room.capacity}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Bed className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-sm sm:text-base">{room.bedType}</span>
              </div>
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-luxury-gold">
                {room.price} <span className="text-sm sm:text-base md:text-lg text-silver">per night</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
            {/* Left Column - Images and Description */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              <div className="mb-6 sm:mb-8">
                <div className="aspect-video mb-3 sm:mb-4 rounded-xl sm:rounded-2xl overflow-hidden">
                  <img
                    src={room.images[0]}
                    alt={room.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 sm:gap-4">
                  {room.images.slice(1).map((image: string, index: number) => (
                    <div key={index} className="aspect-video rounded-lg sm:rounded-xl overflow-hidden">
                      <img
                        src={image}
                        alt={`${room.name} ${index + 2}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl font-playfair font-semibold mb-3 sm:mb-4">
                  Room Description
                </h2>
                <p className="text-silver text-base sm:text-lg leading-relaxed">
                  {room.description}
                </p>
              </div>

              {/* Amenities */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl font-playfair font-semibold mb-4 sm:mb-6">
                  Amenities & Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {room.amenities.map((amenity: string, index: number) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-luxury-gold rounded-full flex-shrink-0"></div>
                      <span className="text-foreground text-sm sm:text-base">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Details */}
              <div className="mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl font-playfair font-semibold mb-3 sm:mb-4">
                  Price Details
                </h2>
                <div className="bg-pearl p-4 sm:p-6 rounded-xl flex flex-col space-y-2">
                  <div className="flex justify-between text-foreground text-base sm:text-lg">
                    <span>Room Price:</span>
                    <span className="font-bold text-luxury-gold">{room.price}</span>
                  </div>
                  <div className="flex justify-between text-foreground text-base sm:text-lg">
                    <span>Per Night</span>
                    <span className="font-semibold">{room.price}</span>
                  </div>
                </div>
              </div>

              {/* Policies */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-playfair font-semibold mb-4 sm:mb-6">
                  Hotel Policies
                </h2>
                <div className="bg-pearl p-4 sm:p-6 rounded-xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {room.policies.map((policy: string, index: number) => (
                      <div key={index} className="flex items-start space-x-3">
                        <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-luxury-gold mt-1 sm:mt-0.5 flex-shrink-0" />
                        <span className="text-foreground text-sm sm:text-base">{policy}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Booking Card */}
            <div className="lg:col-span-1">
              <div className="card-luxury lg:sticky lg:top-24">
                <h3 className="text-xl sm:text-2xl font-playfair font-semibold mb-4 sm:mb-6">
                  Reserve Your Stay
                </h3>
                
                <BookingForm preselectedRoom={roomId as string} />
                
                <div className="mt-4 sm:mt-6 text-center text-xs sm:text-sm text-silver">
                  <p>Free cancellation until 24 hours before check-in</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RoomDetail;
