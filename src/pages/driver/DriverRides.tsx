import { useState } from "react";
import { motion } from "framer-motion";
import { Navigation, Clock, MapPin, Phone, MessageSquare, Check, X, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DriverLayout } from "@/components/layout/DriverLayout";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const activeRide = {
  id: 1,
  client: "Marie Laurent",
  phone: "+33 6 98 76 54 32",
  pickup: "15 Avenue Montaigne, Paris 8ème",
  destination: "Aéroport CDG Terminal 2F",
  status: "en_route_pickup",
  distance: "2.5 km",
  eta: "8 min",
};

const upcomingRides = [
  {
    id: 2,
    client: "Pierre Martin",
    pickup: "Gare du Nord",
    destination: "La Défense",
    time: "16:30",
    price: "45€",
  },
  {
    id: 3,
    client: "Sophie Dubois",
    pickup: "Opéra Garnier",
    destination: "Neuilly-sur-Seine",
    time: "18:00",
    price: "35€",
  },
];

const completedRides = [
  {
    id: 4,
    client: "Jean Dupont",
    pickup: "Paris 16ème",
    destination: "Orly",
    time: "09:15",
    price: "55€",
    rating: 5,
  },
  {
    id: 5,
    client: "Emma Wilson",
    pickup: "Tour Eiffel",
    destination: "Le Marais",
    time: "11:30",
    price: "25€",
    rating: 5,
  },
];

const DriverRides = () => {
  const [currentTab, setCurrentTab] = useState("active");

  return (
    <DriverLayout>
      <div className="space-y-6 pb-20 lg:pb-0">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold text-foreground">Mes courses</h1>
          <p className="text-muted-foreground">Gérez vos courses en temps réel</p>
        </motion.div>

        {/* Active Ride */}
        {activeRide && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border-emerald-500/30">
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge className="bg-emerald-500/20 text-emerald-500 hover:bg-emerald-500/30">
                    Course en cours
                  </Badge>
                  <span className="text-sm text-muted-foreground">ID #{activeRide.id}</span>
                </div>

                {/* Client Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <span className="text-emerald-500 font-bold text-lg">ML</span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{activeRide.client}</div>
                      <div className="text-sm text-muted-foreground">{activeRide.phone}</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="icon" variant="outline" className="rounded-full">
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="outline" className="rounded-full">
                      <Phone className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Status Progress */}
                <div className="flex items-center gap-2 p-3 bg-background/50 rounded-xl">
                  <div className="flex-1 text-center">
                    <div className="w-8 h-8 mx-auto rounded-full bg-emerald-500 flex items-center justify-center">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div className="text-xs mt-1 text-emerald-500">Acceptée</div>
                  </div>
                  <div className="flex-1 h-1 bg-emerald-500 rounded" />
                  <div className="flex-1 text-center">
                    <div className="w-8 h-8 mx-auto rounded-full bg-emerald-500 flex items-center justify-center animate-pulse">
                      <Navigation className="h-4 w-4 text-white" />
                    </div>
                    <div className="text-xs mt-1 text-emerald-500">En route</div>
                  </div>
                  <div className="flex-1 h-1 bg-muted rounded" />
                  <div className="flex-1 text-center">
                    <div className="w-8 h-8 mx-auto rounded-full bg-muted flex items-center justify-center">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="text-xs mt-1 text-muted-foreground">Arrivée</div>
                  </div>
                </div>

                {/* Route Info */}
                <div className="space-y-3 p-4 bg-background/50 rounded-xl">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-muted-foreground">Prise en charge</div>
                      <div className="font-medium text-foreground">{activeRide.pickup}</div>
                    </div>
                  </div>
                  <div className="ml-1.5 border-l-2 border-dashed border-muted-foreground/30 h-4" />
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-muted-foreground">Destination</div>
                      <div className="font-medium text-foreground">{activeRide.destination}</div>
                    </div>
                  </div>
                </div>

                {/* ETA */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {activeRide.distance}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-emerald-500 font-medium">
                    <Clock className="h-4 w-4" />
                    ETA: {activeRide.eta}
                  </div>
                </div>

                {/* Navigation Button */}
                <Button className="w-full gap-2 bg-emerald-500 hover:bg-emerald-600">
                  <Navigation className="h-4 w-4" />
                  Ouvrir dans Maps
                </Button>
              </CardContent>
            </Card>
          </motion.section>
        )}

        {/* Tabs */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs value={currentTab} onValueChange={setCurrentTab}>
            <TabsList className="w-full">
              <TabsTrigger value="upcoming" className="flex-1">À venir (2)</TabsTrigger>
              <TabsTrigger value="completed" className="flex-1">Terminées</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="mt-4 space-y-3">
              {upcomingRides.map((ride) => (
                <Card key={ride.id} className="bg-card/50 backdrop-blur-sm border-border/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-primary font-semibold">{ride.client[0]}</span>
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{ride.client}</div>
                          <div className="text-sm text-muted-foreground">{ride.pickup} → {ride.destination}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-foreground">{ride.price}</div>
                        <div className="text-sm text-muted-foreground">{ride.time}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="completed" className="mt-4 space-y-3">
              {completedRides.map((ride) => (
                <Card key={ride.id} className="bg-card/50 backdrop-blur-sm border-border/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                          <span className="text-muted-foreground font-semibold">{ride.client[0]}</span>
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{ride.client}</div>
                          <div className="text-sm text-muted-foreground">{ride.pickup} → {ride.destination}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-foreground">{ride.price}</div>
                        <div className="flex items-center gap-1 text-gold text-sm">
                          <Star className="h-3 w-3 fill-current" />
                          {ride.rating}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </motion.section>
      </div>
    </DriverLayout>
  );
};

export default DriverRides;
