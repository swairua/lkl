import { Button } from "@/components/ui/button";
import { Play, Calendar, Crown, Globe } from "lucide-react";
import heroBackground from "@/assets/hero-worship-background.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroBackground} 
          alt="Worship Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-80"></div>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-2 mb-8">
            <Crown className="h-5 w-5 text-royal-gold" />
            <span className="text-sm font-medium text-white">Apostolic Ministry</span>
            <Globe className="h-5 w-5 text-royal-gold" />
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Raising <span className="text-royal-gold">Kings</span>,<br />
            Liberating <span className="text-royal-gold">Nations</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Teaching, Enriching, Empowering, Liberating & Making Humanity Rich through the Spirit of Liberty
          </p>

          {/* Quote */}
          <blockquote className="text-lg text-royal-gold italic mb-12 font-medium">
            "The Spirit of God is the Spirit of Liberty"
          </blockquote>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="lg" className="w-full sm:w-auto">
              <Calendar className="h-5 w-5 mr-2" />
              Join Us This Sunday
            </Button>
            <Button variant="outline-gold" size="lg" className="w-full sm:w-auto">
              <Play className="h-5 w-5 mr-2" />
              Watch Live
            </Button>
          </div>

          {/* Service Info */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <h3 className="font-semibold text-white mb-1">Sunday Service</h3>
              <p className="text-white/80 text-sm">9:00 AM - 12:00 PM</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <h3 className="font-semibold text-white mb-1">Location</h3>
              <p className="text-white/80 text-sm">Dominion Assembly, Thika</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 sm:col-span-2 lg:col-span-1">
              <h3 className="font-semibold text-white mb-1">Live Stream</h3>
              <p className="text-white/80 text-sm">YouTube & Facebook</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;