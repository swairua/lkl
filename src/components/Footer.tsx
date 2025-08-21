import { Crown, Facebook, Youtube, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import lkccLogo from "@/assets/lkcc-logo.jpg";

const Footer = () => {
  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Sermons", href: "#sermons" },
    { name: "Ministries", href: "#ministries" },
    { name: "Service Times", href: "#services" },
    { name: "Contact", href: "#contact" },
    { name: "Give Online", href: "#contact" },
  ];

  const ministries = [
    "Men's Ministry",
    "Women's Ministry", 
    "Youth Ministry",
    "Children's Ministry",
    "Worship Ministry",
    "Outreach Ministry",
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer className="bg-royal-purple text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Church Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center space-x-3">
              <img src={lkccLogo} alt="LKCC Logo" className="h-12 w-12 rounded-full" />
              <div>
                <h3 className="text-xl font-bold">LKCC</h3>
                <p className="text-royal-gold text-sm">Liberty Kings Christian Church</p>
              </div>
            </div>
            
            <p className="text-white/80 leading-relaxed">
              Teaching, Enriching, Empowering, Liberating & Making Humanity Rich through the Spirit of Liberty.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-royal-gold flex-shrink-0" />
                <span className="text-sm">Dominion Assembly, Thika</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-royal-gold flex-shrink-0" />
                <span className="text-sm">+254 712 345 678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-royal-gold flex-shrink-0" />
                <span className="text-sm">info@lkcc.co.ke</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-royal-gold">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-white/80 hover:text-royal-gold transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Ministries */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-royal-gold">Ministries</h4>
            <ul className="space-y-3">
              {ministries.map((ministry, index) => (
                <li key={index}>
                  <span className="text-white/80 text-sm">{ministry}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-royal-gold">Service Times</h4>
            <div className="space-y-3 mb-8">
              <div>
                <p className="font-semibold text-sm">Sunday Service</p>
                <p className="text-white/80 text-sm">9:00 AM - 12:00 PM</p>
              </div>
              <div>
                <p className="font-semibold text-sm">Midweek Service</p>
                <p className="text-white/80 text-sm">Wednesday 6:00 PM</p>
              </div>
              <div>
                <p className="font-semibold text-sm">Youth Service</p>
                <p className="text-white/80 text-sm">Friday 6:00 PM</p>
              </div>
            </div>

            <div>
              <h5 className="font-semibold mb-4 text-royal-gold">Follow Us</h5>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="bg-white/10 p-2 rounded-full hover:bg-royal-gold hover:text-royal-purple transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <Crown className="h-5 w-5 text-royal-gold" />
              <p className="text-sm text-white/80">
                © 2024 Liberty Kings Christian Church. All rights reserved.
              </p>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-white/80 hover:text-royal-gold transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/80 hover:text-royal-gold transition-colors">
                Terms of Service
              </a>
            </div>
          </div>

          {/* Apostle Credit */}
          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-royal-gold text-sm font-medium">
              Lead Pastor: Apostle Sam K. N. Victor & Pastor Naomi Victor
            </p>
            <p className="text-white/60 text-xs mt-1">
              Under the Spiritual Covering of Bishop Patrick Kariuki
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;