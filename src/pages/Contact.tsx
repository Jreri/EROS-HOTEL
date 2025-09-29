import React, { useState } from "react";
import Layout from "@/components/Layout";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Contact: React.FC = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // simple client-side validation
    if (!form.firstName || !form.email || !form.message) {
      toast({
        title: "Please fill required fields",
        description: "First name, email, and message are required.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        toast({
          title: "Message Sent",
          description: "Thank you — we received your message and will respond soon.",
        });
        setForm({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          subject: "General Inquiry",
          message: "",
        });
      } else {
        toast({
          title: "Send Failed",
          description: result?.message || "Unable to send message. Try again later.",
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error("Contact submit error:", err);
      toast({
        title: "Network Error",
        description: "Unable to reach server. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="py-20">
      {/* Contact Information */}
<div className="flex flex-col items-center justify-center text-center">
  <h2 className="text-2xl sm:text-3xl font-playfair font-bold mb-6 sm:mb-8">
    Get In Touch
  </h2>
  <div className="space-y-6 sm:space-y-8 w-full max-w-md">
    <div className="flex items-start space-x-3 sm:space-x-4">
      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-luxury-gold-light rounded-xl flex items-center justify-center flex-shrink-0">
        <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-luxury-gold" />
      </div>
      <div className="text-left">
        <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Phone</h3>
        <p className="text-silver text-base sm:text-lg">0908 449 9999</p>
        <p className="text-xs sm:text-sm text-silver">Available 24/7 for reservations and inquiries</p>
      </div>
    </div>

    <div className="flex items-start space-x-3 sm:space-x-4">
      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-luxury-gold-light rounded-xl flex items-center justify-center flex-shrink-0">
        <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-luxury-gold" />
      </div>
      <div className="text-left">
        <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Email</h3>
        <p className="text-silver text-base sm:text-lg">reservations@eroshotel.com</p>
        <p className="text-xs sm:text-sm text-silver">We'll respond within 24 hours</p>
      </div>
    </div>

    <div className="flex items-start space-x-3 sm:space-x-4">
      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-luxury-gold-light rounded-xl flex items-center justify-center flex-shrink-0">
        <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-luxury-gold" />
      </div>
      <div className="text-left">
        <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Location</h3>
        <p className="text-silver text-base sm:text-lg">Premium Location, City Center</p>
        <p className="text-xs sm:text-sm text-silver">Victoria Island, Lagos, Nigeria</p>
      </div>
    </div>

    <div className="flex items-start space-x-3 sm:space-x-4">
      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-luxury-gold-light rounded-xl flex items-center justify-center flex-shrink-0">
        <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-luxury-gold" />
      </div>
      <div className="text-left">
        <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Front Desk Hours</h3>
        <p className="text-silver text-base sm:text-lg">24/7 Available</p>
        <p className="text-xs sm:text-sm text-silver">Check-in: 2:00 PM | Check-out: 12:00 PM</p>
      </div>
    </div>
  </div>
</div>


            {/* Contact Form
            <div className="card-luxury">
              <h2 className="text-2xl sm:text-3xl font-playfair font-bold mb-6 sm:mb-8">
                Send Us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                      type="text"
                      className="w-full px-3 sm:px-4 py-3 text-sm sm:text-base border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-luxury-gold"
                      placeholder="Enter your first name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                    <input
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      type="text"
                      className="w-full px-3 sm:px-4 py-3 text-sm sm:text-base border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-luxury-gold"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    type="email"
                    className="w-full px-3 sm:px-4 py-3 text-sm sm:text-base border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-luxury-gold"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    type="tel"
                    className="w-full px-3 sm:px-4 py-3 text-sm sm:text-base border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-luxury-gold"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-3 text-sm sm:text-base border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-luxury-gold bg-background"
                  >
                    <option>General Inquiry</option>
                    <option>Room Reservation</option>
                    <option>Event Booking</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-3 sm:px-4 py-3 text-sm sm:text-base border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-luxury-gold resize-none"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-luxury text-sm sm:text-base px-6 py-3"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div> */}
          </div>

          {/* Map Section */}
          <div className="mt-16 sm:mt-20">
            <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-center mb-6 sm:mb-8">
              Our Location
            </h2>
            <div className="rounded-2xl overflow-hidden shadow-elegant">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7985622849626!2d3.4157545147659273!3d6.428055595367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf4c39b1c8e49%3A0x5ae0db41e8d1b133!2sVictoria%20Island%2C%20Lagos!5e0!3m2!1sen!2sng!4v1647885000000!5m2!1sen!2sng"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Eros Hotel Location"
              />
            </div>
          </div>
    </Layout>
  );
};

export default Contact;
