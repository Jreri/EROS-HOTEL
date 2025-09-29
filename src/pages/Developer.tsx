import Layout from "@/components/Layout";
import { Phone, Mail, Instagram, MessageCircle, Code, Globe, Smartphone } from "lucide-react";

const Developer = () => {
  const services = [
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Web Development",
      description: "Modern, responsive websites and web applications"
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications"
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "Custom Software",
      description: "Tailored software solutions for your business needs"
    }
  ];

  return (
    <Layout>
      <div className="py-20">
        {/* Header */}
        <div className="container mx-auto px-4 text-center mb-16">
          <h1 className="text-5xl font-playfair font-bold mb-6">
            Developed by <span className="text-luxury-gradient">Ched Dev</span>
          </h1>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Professional web development and digital solutions for modern businesses.
          </p>
        </div>

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Developer Info */}
            <div>
              <div className="mb-8">
                <h2 className="text-4xl font-playfair font-bold mb-6">
                  About the <span className="text-luxury-gradient">Developer</span>
                </h2>
                <p className="text-silver text-lg leading-relaxed mb-6">
                  Ched Dev is a professional software developer specializing in creating modern, 
                  responsive web applications and mobile solutions. With expertise in the latest 
                  technologies and frameworks, I help businesses establish a strong digital presence.
                </p>
                <p className="text-silver text-lg leading-relaxed">
                  From concept to deployment, I work closely with clients to deliver high-quality, 
                  scalable solutions that meet their specific business requirements and exceed expectations.
                </p>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold-light rounded-xl flex items-center justify-center">
                    <Phone className="h-6 w-6 text-luxury-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-silver">+234 XXX XXX XXXX</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold-light rounded-xl flex items-center justify-center">
                    <Mail className="h-6 w-6 text-luxury-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-silver">hello@cheddev.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold-light rounded-xl flex items-center justify-center">
                    <Instagram className="h-6 w-6 text-luxury-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Instagram</h3>
                    <p className="text-silver">@ched.dev</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold-light rounded-xl flex items-center justify-center">
                    <MessageCircle className="h-6 w-6 text-luxury-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold">WhatsApp</h3>
                    <p className="text-silver">wa.me/234XXXXXXXXXX</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Developer Image/Card */}
            <div className="relative">
              <div className="card-luxury text-center">
                <div className="w-32 h-32 bg-luxury-gold-light rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Code className="h-16 w-16 text-luxury-gold" />
                </div>
                <h3 className="text-2xl font-playfair font-bold mb-2">Ched Dev</h3>
                <p className="text-luxury-gold font-medium mb-4">Full-Stack Developer</p>
                <p className="text-silver mb-6">
                  Crafting digital experiences with modern technologies and clean, maintainable code.
                </p>
                <div className="flex justify-center space-x-4">
                  <a
                    href="#"
                    className="w-10 h-10 bg-luxury-gold text-luxury-gold-foreground rounded-full flex items-center justify-center hover:bg-luxury-gold-dark transition-colors duration-300"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-luxury-gold text-luxury-gold-foreground rounded-full flex items-center justify-center hover:bg-luxury-gold-dark transition-colors duration-300"
                  >
                    <MessageCircle className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-luxury-gold text-luxury-gold-foreground rounded-full flex items-center justify-center hover:bg-luxury-gold-dark transition-colors duration-300"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="mt-20">
            <h2 className="text-4xl font-playfair font-bold text-center mb-12">
              Development <span className="text-luxury-gradient">Services</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="text-center fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 bg-luxury-gold-light rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <div className="text-luxury-gold">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-playfair font-semibold mb-3">
                    {service.title}
                  </h3>
                  <p className="text-silver">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-20">
            <div className="bg-gradient-to-r from-luxury-gold to-luxury-gold-dark rounded-3xl p-12 text-center">
              <h2 className="text-4xl font-playfair font-bold text-luxury-gold-foreground mb-6">
                Need a Developer?
              </h2>
              <p className="text-xl text-luxury-gold-foreground/80 mb-8 max-w-2xl mx-auto">
                Let's discuss your next project and bring your digital vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-elegant">
                  Get In Touch
                </button>
                <button className="btn-outline-luxury text-luxury-gold-foreground border-luxury-gold-foreground hover:bg-luxury-gold-foreground hover:text-luxury-gold">
                  View Portfolio
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Developer;