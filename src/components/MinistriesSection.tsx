import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Heart, Mic, Baby, UserCheck, MapPin, Calendar, Quote } from "lucide-react";

const MinistriesSection = () => {
  const ministries = [
    {
      icon: UserCheck,
      title: "Men's Ministry",
      description: "Empowering men to be godly leaders in their families and communities.",
      color: "bg-royal-purple",
    },
    {
      icon: Heart,
      title: "Women's Ministry", 
      description: "Nurturing women of virtue, strength, and spiritual excellence.",
      color: "bg-royal-gold",
    },
    {
      icon: Users,
      title: "Youth Ministry",
      description: "Raising the next generation of kingdom leaders and world changers.",
      color: "bg-royal-purple-light",
    },
    {
      icon: Baby,
      title: "Children's Ministry",
      description: "Teaching young hearts to love Jesus and walk in His ways.",
      color: "bg-royal-gold-light",
    },
    {
      icon: Mic,
      title: "Worship Ministry",
      description: "Leading God's people into powerful worship and divine presence.",
      color: "bg-royal-purple",
    },
    {
      icon: MapPin,
      title: "Outreach Ministry",
      description: "Taking the Gospel beyond the church walls to transform communities.",
      color: "bg-royal-gold",
    },
  ];

  const outreachEvents = [
    {
      title: "Crown Jesus Worship Gatherings",
      description: "City-wide worship events where we crown Jesus as King over our region.",
      date: "Monthly",
      icon: Calendar,
    },
    {
      title: "Guarding the Gates",
      description: "Strategic prayer initiatives to guard our communities spiritually.",
      date: "Weekly",
      icon: UserCheck,
    },
  ];

  const testimonials = [
    {
      text: "LKCC transformed my life. I discovered my royal identity and now walk in true liberty.",
      author: "Mary W.",
      role: "Church Member",
    },
    {
      text: "The teaching here is powerful. I've experienced breakthrough in every area of my life.",
      author: "John K.",
      role: "Youth Leader",
    },
    {
      text: "This church family embraced us with love. We've found our spiritual home here.",
      author: "The Njoroge Family",
      role: "New Members",
    },
  ];

  return (
    <section id="ministries" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-royal-purple mb-4">
            Ministries & Community
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover your place in God's family through our life-giving ministries and community outreach
          </p>
        </div>

        {/* Ministries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {ministries.map((ministry, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-all duration-300 border-royal-purple/20">
              <CardContent className="p-6 text-center">
                <div className={`${ministry.color} p-4 rounded-full w-fit mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <ministry.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-royal-purple mb-3">{ministry.title}</h3>
                <p className="text-muted-foreground mb-4">{ministry.description}</p>
                <Button variant="outline-royal" size="sm">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Outreach Events */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-royal-purple text-center mb-12">Special Outreach Events</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {outreachEvents.map((event, index) => (
              <Card key={index} className="bg-gradient-royal text-white overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-white/20 p-3 rounded-full flex-shrink-0">
                      <event.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{event.title}</h4>
                      <p className="text-white/90 mb-4">{event.description}</p>
                      <div className="flex items-center space-x-4">
                        <span className="bg-royal-gold text-royal-purple-dark px-3 py-1 rounded-full text-sm font-semibold">
                          {event.date}
                        </span>
                        <Button variant="outline-gold" size="sm">
                          Join Event
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="bg-muted/50 rounded-2xl p-8 lg:p-12">
          <h3 className="text-3xl font-bold text-royal-purple text-center mb-12">Testimonies of Transformation</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card border-royal-purple/20">
                <CardContent className="p-6">
                  <Quote className="h-8 w-8 text-royal-gold mb-4" />
                  <p className="text-muted-foreground italic mb-4">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold text-royal-purple">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-gold rounded-2xl p-8 text-royal-purple-dark">
            <h3 className="text-2xl font-bold mb-4">Ready to Get Involved?</h3>
            <p className="text-lg mb-6 opacity-90">
              Join one of our ministries and discover your purpose in God's kingdom
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Connect With a Ministry
              </Button>
              <Button variant="outline-royal" size="lg">
                Volunteer Opportunities
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MinistriesSection;