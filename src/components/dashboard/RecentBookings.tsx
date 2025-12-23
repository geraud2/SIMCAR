import { motion } from "framer-motion";
import { Clock, MapPin, User, Car } from "lucide-react";
import { cn } from "@/lib/utils";

const bookings = [
  {
    id: "RES-001",
    client: "Marie Dupont",
    driver: "Jean Martin",
    from: "Aéroport CDG",
    to: "Paris 8ème",
    status: "en_cours",
    time: "14:30",
    amount: "85€",
  },
  {
    id: "RES-002",
    client: "Pierre Lambert",
    driver: "Sophie Leclerc",
    from: "Gare de Lyon",
    to: "La Défense",
    status: "terminee",
    time: "13:45",
    amount: "42€",
  },
  {
    id: "RES-003",
    client: "Léa Bernard",
    driver: "Non affecté",
    from: "Montmartre",
    to: "Opéra",
    status: "en_attente",
    time: "15:00",
    amount: "28€",
  },
  {
    id: "RES-004",
    client: "Thomas Moreau",
    driver: "Marc Durand",
    from: "Champs-Élysées",
    to: "Orly",
    status: "affectee",
    time: "15:30",
    amount: "72€",
  },
  {
    id: "RES-005",
    client: "Emma Petit",
    driver: "Jean Martin",
    from: "Saint-Germain",
    to: "Bastille",
    status: "annulee",
    time: "12:00",
    amount: "25€",
  },
];

const statusConfig = {
  en_attente: { label: "En attente", className: "badge-warning" },
  affectee: { label: "Affectée", className: "badge-info" },
  en_cours: { label: "En cours", className: "badge-success" },
  terminee: { label: "Terminée", className: "badge-muted" },
  annulee: { label: "Annulée", className: "badge-destructive" },
};

export const RecentBookings = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="glass-card overflow-hidden"
    >
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Réservations récentes</h3>
            <p className="text-sm text-muted-foreground">Dernières courses en temps réel</p>
          </div>
          <button className="text-sm text-primary hover:underline">Voir tout</button>
        </div>
      </div>
      <div className="divide-y divide-border">
        {bookings.map((booking, index) => (
          <motion.div
            key={booking.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 * index }}
            className="p-4 table-row-hover"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-medium text-foreground">{booking.id}</span>
                  <span
                    className={cn(
                      statusConfig[booking.status as keyof typeof statusConfig].className
                    )}
                  >
                    {statusConfig[booking.status as keyof typeof statusConfig].label}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <User className="w-4 h-4 shrink-0" />
                    <span className="truncate">{booking.client}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Car className="w-4 h-4 shrink-0" />
                    <span className={cn("truncate", booking.driver === "Non affecté" && "text-warning")}>
                      {booking.driver}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground md:col-span-2">
                    <MapPin className="w-4 h-4 shrink-0 text-success" />
                    <span className="truncate">{booking.from}</span>
                    <span className="text-muted-foreground">→</span>
                    <MapPin className="w-4 h-4 shrink-0 text-destructive" />
                    <span className="truncate">{booking.to}</span>
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-lg font-semibold text-foreground">{booking.amount}</p>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{booking.time}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
