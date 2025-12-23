import { motion } from "framer-motion";
import { Navigation, Clock, TrendingUp, Star, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DriverLayout } from "@/components/layout/DriverLayout";
import { Badge } from "@/components/ui/badge";

const stats = [
  { label: "Courses aujourd'hui", value: "8", icon: Navigation, color: "text-primary" },
  { label: "Heures en ligne", value: "6h30", icon: Clock, color: "text-emerald-500" },
  { label: "Gains du jour", value: "185€", icon: TrendingUp, color: "text-gold" },
  { label: "Note moyenne", value: "4.9", icon: Star, color: "text-gold" },
];

const pendingRide = {
  id: 1,
  client: "Marie Laurent",
  phone: "+33 6 98 76 54 32",
  pickup: "15 Avenue Montaigne, Paris 8ème",
  destination: "Aéroport CDG Terminal 2F",
  time: "Dans 15 min",
  distance: "35 km",
  estimatedPrice: "75€",
  vehicleType: "Berline",
};

const DriverHome = () => {
  return (
    <DriverLayout>
      <div className="space-y-6 pb-20 lg:pb-0">
        {/* Welcome Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-2xl font-bold text-foreground">Bonjour, Mohamed 👋</h1>
          <p className="text-muted-foreground">Vous avez une nouvelle course en attente</p>
        </motion.section>

        {/* Stats Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-muted ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.section>

        {/* Pending Ride */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Course en attente</h2>
            <Badge className="bg-gold/20 text-gold hover:bg-gold/30">Nouvelle</Badge>
          </div>

          <Card className="bg-gradient-to-br from-gold/10 to-gold/5 border-gold/30">
            <CardContent className="p-5 space-y-4">
              {/* Client Info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                    <span className="text-gold font-bold text-lg">ML</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{pendingRide.client}</div>
                    <div className="text-sm text-muted-foreground">{pendingRide.vehicleType}</div>
                  </div>
                </div>
                <Button size="icon" variant="outline" className="rounded-full border-gold/30 text-gold hover:bg-gold hover:text-background">
                  <Phone className="h-4 w-4" />
                </Button>
              </div>

              {/* Route */}
              <div className="space-y-3 p-4 bg-background/50 rounded-xl">
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground">Prise en charge</div>
                    <div className="font-medium text-foreground">{pendingRide.pickup}</div>
                  </div>
                </div>
                <div className="ml-1.5 border-l-2 border-dashed border-muted-foreground/30 h-4" />
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <div className="w-3 h-3 rounded-full bg-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground">Destination</div>
                    <div className="font-medium text-foreground">{pendingRide.destination}</div>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                  <span className="text-muted-foreground">
                    <Clock className="h-4 w-4 inline mr-1" />
                    {pendingRide.time}
                  </span>
                  <span className="text-muted-foreground">
                    <MapPin className="h-4 w-4 inline mr-1" />
                    {pendingRide.distance}
                  </span>
                </div>
                <span className="text-xl font-bold text-gold">{pendingRide.estimatedPrice}</span>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button variant="outline" className="flex-1">
                  Refuser
                </Button>
                <Button className="flex-1 bg-gold hover:bg-gold/90 text-background">
                  Accepter la course
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* Quick Actions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 gap-4"
        >
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-colors cursor-pointer">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <Navigation className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="font-semibold text-foreground">Mes courses</div>
                <div className="text-sm text-muted-foreground">Voir l'historique</div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-gold/30 transition-colors cursor-pointer">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gold/10">
                <TrendingUp className="h-6 w-6 text-gold" />
              </div>
              <div>
                <div className="font-semibold text-foreground">Mes gains</div>
                <div className="text-sm text-muted-foreground">Voir les détails</div>
              </div>
            </CardContent>
          </Card>
        </motion.section>
      </div>
    </DriverLayout>
  );
};

export default DriverHome;
