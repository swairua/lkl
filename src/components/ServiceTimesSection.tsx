import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, MapPin, Calendar, Navigation, Phone, Globe } from "lucide-react";

const ServiceTimesSection = () => {
  const services = [
    {
      title: "Sunday Service",
      time: "9:00 AM - 12:00 PM",
      description: "Main worship service with powerful teaching and ministry",
      icon: Calendar,
      highlight: true,
    },
    {
      title: "Midweek Service",
      time: "Wednesday 6:00 PM",
      description: "Bible study and prayer meeting",
      icon: Clock,
      highlight: false,
    },
    {
      title: "Youth Service",
      time: "Friday 6:00 PM",
      description: "Dynamic service for young people",
      icon: Clock,
      highlight: false,
    },
    {
      title: "Prayer Meeting",
      time: "Saturday 6:00 AM",
      description: "Early morning prayer and intercession",
      icon: Clock,
      highlight: false,
    },
  ];

  const locationInfo = [
    {
      label: "Address",
      value: "Dominion Assembly, Thika",
      icon: MapPin,
    },
    {
      label: "Contact", 
      value: "+254 712 345 678",
      icon: Phone,
    },
    {
      label: "Online",
      value: "YouTube & Facebook Live",
      icon: Globe,
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-royal-purple mb-4">
            Service Times & Location
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join us for life-transforming worship and powerful biblical teaching
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Service Times */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-royal-purple mb-6">Weekly Services</h3>
            
            {services.map((service, index) => (
              <Card 
                key={index} 
                className={`border-royal-purple/20 hover:shadow-royal transition-all duration-300 ${
                  service.highlight ? 'bg-gradient-royal text-white' : 'bg-card'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-full ${
                      service.highlight ? 'bg-white/20' : 'bg-royal-purple'
                    }`}>
                      <service.icon className={`h-6 w-6 ${
                        service.highlight ? 'text-white' : 'text-white'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className={`text-xl font-bold ${
                          service.highlight ? 'text-white' : 'text-royal-purple'
                        }`}>
                          {service.title}
                        </h4>
                        {service.highlight && (
                          <span className="bg-royal-gold text-royal-purple-dark px-3 py-1 rounded-full text-sm font-semibold">
                            Main Service
                          </span>
                        )}
                      </div>
                      <p className={`text-lg font-semibold mb-2 ${
                        service.highlight ? 'text-royal-gold' : 'text-royal-purple'
                      }`}>
                        {service.time}
                      </p>
                      <p className={service.highlight ? 'text-white/90' : 'text-muted-foreground'}>
                        {service.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="pt-6">
              <Button variant="gold" size="lg" className="w-full">
                <Calendar className="h-5 w-5 mr-2" />
                Add to Calendar
              </Button>
            </div>
          </div>

          {/* Location & Contact */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-royal-purple mb-6">Find Us</h3>
            
            {/* Location Details */}
            <div className="space-y-4">
              {locationInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-card rounded-lg border border-royal-purple/20">
                  <div className="bg-royal-purple p-2 rounded-full">
                    <info.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{info.label}</p>
                    <p className="font-semibold text-royal-purple">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="h-64 bg-gradient-to-br from-royal-purple to-royal-purple-light flex items-center justify-center">
                  <div className="text-center text-white">
                    <MapPin className="h-12 w-12 mx-auto mb-4 opacity-80" />
                    <p className="text-lg font-semibold mb-2">Dominion Assembly, Thika</p>
                    <p className="text-white/80 mb-4">Interactive map coming soon</p>
                    <Button variant="outline-gold" size="sm">
                      <Navigation className="h-4 w-4 mr-2" />
                      Get Directions
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* First Time Visitor Info */}
            <Card className="bg-gradient-gold text-royal-purple-dark">
              <CardContent className="p-6">
                <h4 className="text-xl font-bold mb-3">First Time Visitor?</h4>
                <p className="mb-4 opacity-90">
                  We'd love to meet you! Come as you are and experience the love of God in our community.
                </p>
                <ul className="space-y-2 text-sm mb-4">
                  <li>• Free parking available</li>
                  <li>• Children's ministry provided</li>
                  <li>• Welcome team to assist you</li>
                  <li>• Comfortable, casual atmosphere</li>
                </ul>
                <Button variant="hero" size="sm">
                  Plan Your Visit
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Live Stream Section */}
        <div className="mt-16 text-center">
          <div className="bg-card rounded-2xl p-8 border border-royal-purple/20">
            <h3 className="text-2xl font-bold text-royal-purple mb-4">Can't Make It In Person?</h3>
            <p className="text-muted-foreground mb-6">
              Join us online for live streaming of our Sunday service
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                <Globe className="h-5 w-5 mr-2" />
                Watch Live on YouTube
              </Button>
              <Button variant="outline-royal" size="lg">
                Facebook Live
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceTimesSection;