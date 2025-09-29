import Layout from "@/components/Layout";
import { Clock, CreditCard, Ban, Users, Key, RotateCcw } from "lucide-react";

const Policies = () => {
  const policies = [
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Check-in & Check-out",
      items: [
        "Check-in time: 2:00 PM",
        "Check-out time: 12:00 PM",
        "Early check-in subject to availability (may incur additional charges)",
        "Late check-out available until 6:00 PM (additional charges apply)",
        "Valid government-issued photo ID required at check-in",
        "Credit card required for incidental charges"
      ]
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Guest Policies",
      items: [
        "Maximum occupancy per room as specified",
        "Extra guest fee: ₦10,000 per person per night",
        "Children under 12 stay free when sharing existing bedding",
        "Additional bedding for children: ₦5,000 per night",
        "All guests must be registered at check-in",
        "Visitors must be registered at front desk"
      ]
    },
    {
      icon: <RotateCcw className="h-8 w-8" />,
      title: "Cancellation & Refund",
      items: [
        "Free cancellation up to 24 hours before check-in",
        "Cancellations within 24 hours: First night charge applies",
        "No-show reservations: Full booking amount charged",
        "Refunds processed within 5-7 business days",
        "Special rates and packages may have different cancellation terms",
        "Group bookings have separate cancellation policies"
      ]
    },
    {
      icon: <CreditCard className="h-8 w-8" />,
      title: "Payment Terms",
      items: [
        "Payment required at time of booking or check-in",
        "Major credit cards accepted (Visa, MasterCard, American Express)",
        "Cash payments accepted in Nigerian Naira",
        "Security deposit may be required for incidentals",
        "All rates are subject to applicable taxes",
        "Prices may vary based on season and availability"
      ]
    },
    {
      icon: <Ban className="h-8 w-8" />,
      title: "Hotel Rules",
      items: [
        "Smoking strictly prohibited in all rooms and public areas",
        "Designated smoking areas available on property",
        "Pets not permitted (service animals welcome)",
        "Loud music or disruptive behavior not allowed after 10:00 PM",
        "Hotel reserves the right to refuse service",
        "Damage to hotel property will be charged to guest account"
      ]
    },
    {
      icon: <Key className="h-8 w-8" />,
      title: "Additional Charges",
      items: [
        "Lost key card replacement: ₦2,000",
        "Internet access: Complimentary for all guests",
        "Parking: ₦5,000 per day (valet service)",
        "Airport shuttle: ₦15,000 per trip",
        "Laundry service: Varies by item",
        "Mini bar charges apply as per consumption"
      ]
    }
  ];

  return (
    <Layout>
      <div className="py-20">
        {/* Header */}
        <div className="container mx-auto px-4 text-center mb-16">
          <h1 className="text-5xl font-playfair font-bold mb-6">
            Hotel <span className="text-luxury-gradient">Policies</span>
          </h1>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Please review our hotel policies to ensure a smooth and enjoyable stay.
          </p>
        </div>

        {/* Policies Grid */}
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {policies.map((policy, index) => (
              <div
                key={index}
                className="card-luxury fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-luxury-gold-light rounded-xl flex items-center justify-center flex-shrink-0">
                    <div className="text-luxury-gold">
                      {policy.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-playfair font-semibold">
                    {policy.title}
                  </h3>
                </div>
                
                <ul className="space-y-3">
                  {policy.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-luxury-gold rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-silver">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="container mx-auto px-4 mt-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-playfair font-bold mb-6">
              Frequently Asked <span className="text-luxury-gradient">Questions</span>
            </h2>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="card-luxury">
              <h3 className="text-xl font-semibold mb-3">What time can I check in?</h3>
              <p className="text-silver">
                Standard check-in time is 2:00 PM. Early check-in is subject to availability and may incur additional charges. Please contact us in advance if you need early check-in.
              </p>
            </div>
            
            <div className="card-luxury">
              <h3 className="text-xl font-semibold mb-3">Do you offer airport transportation?</h3>
              <p className="text-silver">
                Yes, we provide airport shuttle service for ₦15,000 per trip. Please arrange this service at least 24 hours in advance through our concierge team.
              </p>
            </div>
            
            <div className="card-luxury">
              <h3 className="text-xl font-semibold mb-3">Is WiFi available throughout the hotel?</h3>
              <p className="text-silver">
                Yes, complimentary high-speed WiFi is available in all rooms and throughout the hotel property for all registered guests.
              </p>
            </div>
            
            <div className="card-luxury">
              <h3 className="text-xl font-semibold mb-3">What is your cancellation policy?</h3>
              <p className="text-silver">
                You can cancel your reservation free of charge up to 24 hours before your check-in date. Cancellations within 24 hours will incur a charge of the first night's stay.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="container mx-auto px-4 mt-20">
          <div className="bg-gradient-to-r from-charcoal to-charcoal-light rounded-3xl p-12 text-center">
            <h2 className="text-4xl font-playfair font-bold text-charcoal-foreground mb-6">
              Have Questions?
            </h2>
            <p className="text-xl text-silver mb-8 max-w-2xl mx-auto">
              Our team is available 24/7 to assist you with any questions about our policies or your stay.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-luxury">
                Call Us: 0908 449 9999
              </button>
              <button className="btn-outline-luxury text-charcoal-foreground border-charcoal-foreground hover:bg-charcoal-foreground hover:text-charcoal">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Policies;