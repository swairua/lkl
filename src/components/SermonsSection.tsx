import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Calendar, Clock, Youtube } from "lucide-react";

const SermonsSection = () => {
  const sermons = [
    {
      title: "The Spirit of Liberty",
      description: "Understanding how God's Spirit brings true freedom and empowerment to believers.",
      date: "January 14, 2024",
      duration: "45 min",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=450&fit=crop",
      type: "sermon"
    },
    {
      title: "Raising Kings in the Kingdom",
      description: "Discovering your royal identity and purpose in God's kingdom.",
      date: "January 7, 2024", 
      duration: "52 min",
      thumbnail: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&h=450&fit=crop",
      type: "sermon"
    },
    {
      title: "Crown Jesus Worship Night",
      description: "Powerful worship experience focusing on exalting Jesus as King.",
      date: "December 30, 2023",
      duration: "1hr 20min",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=450&fit=crop",
      type: "worship"
    }
  ];

  const prophecies = [
    {
      title: "Prophetic Word for 2024",
      description: "Divine direction and insight for the year ahead.",
      date: "January 1, 2024",
      duration: "25 min",
      thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=450&fit=crop",
      type: "prophetic"
    },
    {
      title: "Liberty Over Bondage",
      description: "Breaking chains and walking in supernatural freedom.",
      date: "December 15, 2023",
      duration: "38 min", 
      thumbnail: "https://images.unsplash.com/photo-1502899576159-f224dc2349fa?w=800&h=450&fit=crop",
      type: "prophetic"
    }
  ];

  const SermonCard = ({ sermon }: { sermon: any }) => (
    <Card className="group hover:shadow-royal transition-all duration-300 overflow-hidden">
      <div className="relative">
        <img 
          src={sermon.thumbnail} 
          alt={sermon.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
        <Button 
          size="icon" 
          variant="hero"
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Play className="h-6 w-6" />
        </Button>
        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1">
          <span className="text-white text-sm flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            {sermon.duration}
          </span>
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="font-semibold text-lg text-royal-purple mb-2 group-hover:text-royal-purple-light transition-colors">
          {sermon.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {sermon.description}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 mr-1" />
            {sermon.date}
          </div>
          <Button variant="outline-royal" size="sm">
            Watch Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section id="sermons" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-royal-purple mb-4">
            Sermons & Media
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Experience the power of God's Word through anointed teachings and worship
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <Button variant="gold" size="lg">
              <Youtube className="h-5 w-5 mr-2" />
              Subscribe to Our Channel
            </Button>
          </div>
        </div>

        {/* Tabs for Different Content */}
        <Tabs defaultValue="sermons" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-12">
            <TabsTrigger value="sermons" className="text-lg">Sermons</TabsTrigger>
            <TabsTrigger value="worship" className="text-lg">Worship Gatherings</TabsTrigger>
            <TabsTrigger value="prophetic" className="text-lg">Prophetic Words</TabsTrigger>
          </TabsList>

          <TabsContent value="sermons" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sermons.filter(s => s.type === 'sermon').map((sermon, index) => (
                <SermonCard key={index} sermon={sermon} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="worship" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sermons.filter(s => s.type === 'worship').map((sermon, index) => (
                <SermonCard key={index} sermon={sermon} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="prophetic" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {prophecies.map((sermon, index) => (
                <SermonCard key={index} sermon={sermon} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-royal rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Never Miss a Message</h3>
            <p className="text-lg mb-6 opacity-90">
              Subscribe to our YouTube channel for the latest sermons, worship sessions, and prophetic words
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg">
                <Youtube className="h-5 w-5 mr-2" />
                YouTube Channel
              </Button>
              <Button variant="outline-gold" size="lg">
                Get Weekly Updates
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SermonsSection;