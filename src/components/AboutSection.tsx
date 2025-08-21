import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Crown, Heart, Users, Globe } from "lucide-react";
const apostlePortrait = "/lovable-uploads/bd0ef64a-4c0b-4057-9fa7-7757206d2b1c.png";
const apostleCouple = "/lovable-uploads/282a2b52-344f-4f44-ae93-16757940ca06.png";

const AboutSection = () => {
  const achievements = [
    {
      icon: Crown,
      title: "Apostolic Calling",
      description: "Called into ministry in 2002, with a divine mandate to raise kings and liberate nations."
    },
    {
      icon: Users,
      title: "Church Planting",
      description: "Supported the launching of multiple churches across Kenya, spreading the gospel of liberty."
    },
    {
      icon: Heart,
      title: "LKCC Founded",
      description: "Established Liberty Kings Christian Church in 2019 with a vision for empowerment."
    },
    {
      icon: Globe,
      title: "Spiritual Covering",
      description: "Under the spiritual covering of Bishop Patrick Kariuki, ensuring biblical foundation."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-royal-purple mb-4">
            About Apostle Sam K. N. Victor
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A man called by God to teach, enrich, empower, liberate and make humanity rich through the Spirit of Liberty
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Portrait & Story */}
          <div className="space-y-8">
            <div className="relative">
              <img 
                src={apostlePortrait} 
                alt="Apostle Sam K. N. Victor" 
                className="w-full max-w-md mx-auto rounded-2xl shadow-elegant"
              />
              <div className="absolute -bottom-4 -right-4 bg-gradient-royal p-4 rounded-full shadow-royal">
                <Crown className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-royal-purple">The Calling</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                In 2002, God called Apostle Sam K. N. Victor into a powerful ministry of liberation and empowerment. 
                His journey began with a divine vision to raise kings and liberate nations through the transformative 
                power of the Gospel.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-royal-purple">The Journey</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Over the years, Apostle Sam has been instrumental in supporting the launch of multiple churches 
                across Kenya. His ministry has been marked by signs, wonders, and the supernatural manifestation 
                of God's power.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-royal-purple">The Vision</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                In 2019, he founded Liberty Kings Christian Church in Thika, under the spiritual covering of 
                Bishop Patrick Kariuki. The church stands as a beacon of hope, empowerment, and liberation for all.
              </p>
            </div>

            <div className="bg-gradient-royal p-6 rounded-xl text-white">
              <blockquote className="text-xl italic font-medium">
                "The Spirit of God is the Spirit of Liberty."
              </blockquote>
              <cite className="text-royal-gold text-sm font-semibold mt-2 block">
                - Apostle Sam K. N. Victor
              </cite>
            </div>
          </div>
        </div>

        {/* Ministry Achievements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((item, index) => (
            <Card key={index} className="border-royal-purple/20 hover:shadow-royal transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="bg-gradient-royal p-3 rounded-full w-fit mx-auto mb-4">
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-royal-purple mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Family Section */}
        <div className="bg-card rounded-2xl p-8 shadow-elegant">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <img 
                src={apostleCouple} 
                alt="Apostle Sam and Pastor Naomi Victor" 
                className="w-full rounded-xl shadow-gold"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-royal-purple">Meet the Lead Pastors</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Apostle Sam K. N. Victor and Pastor Naomi Victor lead Liberty Kings Christian Church 
                with passion, dedication, and a heart for God's people. Together, they are committed 
                to teaching, enriching, empowering, and liberating God's people.
              </p>
              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-royal-purple">Apostle Sam K. N. Victor</h4>
                  <p className="text-muted-foreground">Lead Pastor & Apostolic Overseer</p>
                </div>
                <div>
                  <h4 className="font-semibold text-royal-purple">Pastor Naomi Victor</h4>
                  <p className="text-muted-foreground">Co-Pastor & Ministry Leader</p>
                </div>
              </div>
              <Button variant="outline-royal">
                Learn More About Our Leadership
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;