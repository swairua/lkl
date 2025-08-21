import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CreditCard, Heart, MessageCircle, Mail, Phone, MapPin, Send } from "lucide-react";

const ContactSection = () => {
  const givingOptions = [
    {
      title: "M-Pesa",
      description: "Send to Paybill 247247",
      icon: Phone,
      color: "bg-green-500",
    },
    {
      title: "Bank Transfer",
      description: "Account details available",
      icon: CreditCard,
      color: "bg-blue-500",
    },
    {
      title: "PayPal",
      description: "Secure online giving",
      icon: CreditCard,
      color: "bg-royal-purple",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-royal-purple mb-4">
            Connect With Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're here to serve you. Get in touch, partner with us, or join our community
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Online Giving */}
          <Card className="lg:col-span-1">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="bg-gradient-gold p-4 rounded-full w-fit mx-auto mb-4">
                  <Heart className="h-8 w-8 text-royal-purple-dark" />
                </div>
                <h3 className="text-2xl font-bold text-royal-purple mb-2">Give Online</h3>
                <p className="text-muted-foreground">Partner with us in advancing God's Kingdom</p>
              </div>

              <div className="space-y-4">
                {givingOptions.map((option, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-background rounded-lg border border-royal-purple/20">
                    <div className={`${option.color} p-2 rounded-full`}>
                      <option.icon className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-royal-purple">{option.title}</p>
                      <p className="text-sm text-muted-foreground">{option.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="gold" className="w-full mt-6">
                <Heart className="h-4 w-4 mr-2" />
                Give Now
              </Button>

              <div className="mt-6 p-4 bg-royal-purple/5 rounded-lg">
                <p className="text-sm text-muted-foreground text-center">
                  "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver." - 2 Cor 9:7
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Forms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Prayer Request */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-gradient-royal p-3 rounded-full">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-royal-purple">Prayer Request</h3>
                    <p className="text-muted-foreground">We believe in the power of prayer</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <Input placeholder="Your Name" />
                  <Input placeholder="Your Email" type="email" />
                </div>
                <Textarea 
                  placeholder="Share your prayer request with us. We will pray for you and believe God for breakthrough in your situation."
                  className="mb-4"
                  rows={4}
                />
                <Button variant="hero">
                  <Send className="h-4 w-4 mr-2" />
                  Submit Prayer Request
                </Button>
              </CardContent>
            </Card>

            {/* Newsletter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-gradient-gold p-3 rounded-full">
                    <Mail className="h-6 w-6 text-royal-purple-dark" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-royal-purple">Stay Empowered Weekly</h3>
                    <p className="text-muted-foreground">Get weekly inspiration and church updates</p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Input placeholder="Enter your email address" type="email" className="flex-1" />
                  <Button variant="outline-royal">
                    Subscribe
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Join thousands receiving weekly encouragement and church updates
                </p>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-royal-purple mb-6">Get In Touch</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
                  <div className="text-center">
                    <div className="bg-royal-purple/10 p-3 rounded-full w-fit mx-auto mb-3">
                      <Phone className="h-6 w-6 text-royal-purple" />
                    </div>
                    <p className="font-semibold text-royal-purple">Call Us</p>
                    <p className="text-sm text-muted-foreground">+254 712 345 678</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-royal-purple/10 p-3 rounded-full w-fit mx-auto mb-3">
                      <Mail className="h-6 w-6 text-royal-purple" />
                    </div>
                    <p className="font-semibold text-royal-purple">Email Us</p>
                    <p className="text-sm text-muted-foreground">info@lkcc.co.ke</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-royal-purple/10 p-3 rounded-full w-fit mx-auto mb-3">
                      <MapPin className="h-6 w-6 text-royal-purple" />
                    </div>
                    <p className="font-semibold text-royal-purple">Visit Us</p>
                    <p className="text-sm text-muted-foreground">Dominion Assembly, Thika</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-royal-purple/20">
                  <Button variant="gold" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    WhatsApp Us
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;