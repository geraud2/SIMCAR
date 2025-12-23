import { motion } from "framer-motion";
import { Star, TrendingUp } from "lucide-react";

const drivers = [
  {
    id: 1,
    name: "Jean Martin",
    avatar: "JM",
    rides: 156,
    revenue: "4,280€",
    rating: 4.9,
    trend: "+12%",
  },
  {
    id: 2,
    name: "Sophie Leclerc",
    avatar: "SL",
    rides: 142,
    revenue: "3,920€",
    rating: 4.8,
    trend: "+8%",
  },
  {
    id: 3,
    name: "Marc Durand",
    avatar: "MD",
    rides: 128,
    revenue: "3,540€",
    rating: 4.7,
    trend: "+5%",
  },
  {
    id: 4,
    name: "Claire Fontaine",
    avatar: "CF",
    rides: 115,
    revenue: "3,180€",
    rating: 4.9,
    trend: "+15%",
  },
];

export const TopDrivers = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="glass-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Top Chauffeurs</h3>
          <p className="text-sm text-muted-foreground">Ce mois-ci</p>
        </div>
        <button className="text-sm text-primary hover:underline">Voir tout</button>
      </div>
      <div className="space-y-4">
        {drivers.map((driver, index) => (
          <motion.div
            key={driver.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 * index }}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer"
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <span className="text-sm font-semibold text-foreground">{driver.avatar}</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-background flex items-center justify-center">
                <span className="text-xs font-bold text-primary">#{index + 1}</span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{driver.name}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{driver.rides} courses</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-primary fill-primary" />
                  <span>{driver.rating}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-foreground">{driver.revenue}</p>
              <div className="flex items-center gap-1 text-xs text-success">
                <TrendingUp className="w-3 h-3" />
                <span>{driver.trend}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
