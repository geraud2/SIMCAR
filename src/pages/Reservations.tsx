import { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Plus,
  MoreVertical,
  MapPin,
  Clock,
  User,
  Car,
  Phone,
  Calendar,
  Eye,
  Edit,
  XCircle,
  UserPlus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const reservations = [
  {
    id: "RES-2024-001",
    client: { name: "Marie Dupont", phone: "+33 6 12 34 56 78" },
    driver: { name: "Jean Martin", phone: "+33 6 11 22 33 44" },
    pickup: { address: "Aéroport CDG Terminal 2E", time: "2024-01-16 14:30" },
    dropoff: { address: "Hôtel Le Bristol, Paris 8ème" },
    status: "en_cours",
    amount: "85€",
    paymentMethod: "carte",
    distance: "32 km",
    estimatedTime: "45 min",
  },
  {
    id: "RES-2024-002",
    client: { name: "Pierre Lambert", phone: "+33 6 98 76 54 32" },
    driver: { name: "Sophie Leclerc", phone: "+33 6 55 66 77 88" },
    pickup: { address: "Gare de Lyon, Hall 1", time: "2024-01-16 15:00" },
    dropoff: { address: "Tour Areva, La Défense" },
    status: "affectee",
    amount: "48€",
    paymentMethod: "especes",
    distance: "18 km",
    estimatedTime: "35 min",
  },
  {
    id: "RES-2024-003",
    client: { name: "Léa Bernard", phone: "+33 7 11 22 33 44" },
    driver: null,
    pickup: { address: "Place du Tertre, Montmartre", time: "2024-01-16 16:00" },
    dropoff: { address: "Opéra Garnier" },
    status: "en_attente",
    amount: "28€",
    paymentMethod: "mobile_money",
    distance: "6 km",
    estimatedTime: "20 min",
  },
  {
    id: "RES-2024-004",
    client: { name: "Thomas Moreau", phone: "+33 6 55 44 33 22" },
    driver: { name: "Marc Durand", phone: "+33 6 99 88 77 66" },
    pickup: { address: "Champs-Élysées Arc de Triomphe", time: "2024-01-16 17:30" },
    dropoff: { address: "Aéroport Orly Terminal 4" },
    status: "affectee",
    amount: "72€",
    paymentMethod: "carte",
    distance: "28 km",
    estimatedTime: "50 min",
  },
  {
    id: "RES-2024-005",
    client: { name: "Emma Petit", phone: "+33 7 99 88 77 66" },
    driver: { name: "Jean Martin", phone: "+33 6 11 22 33 44" },
    pickup: { address: "Saint-Germain-des-Prés", time: "2024-01-16 12:00" },
    dropoff: { address: "Place de la Bastille" },
    status: "terminee",
    amount: "25€",
    paymentMethod: "carte",
    distance: "4 km",
    estimatedTime: "15 min",
  },
  {
    id: "RES-2024-006",
    client: { name: "Lucas Martin", phone: "+33 6 77 88 99 00" },
    driver: null,
    pickup: { address: "Gare Montparnasse", time: "2024-01-16 18:00" },
    dropoff: { address: "Disneyland Paris" },
    status: "annulee",
    amount: "95€",
    paymentMethod: "carte",
    distance: "42 km",
    estimatedTime: "55 min",
  },
];

const statusConfig = {
  en_attente: { label: "En attente", className: "badge-warning" },
  affectee: { label: "Affectée", className: "badge-info" },
  en_cours: { label: "En cours", className: "badge-success" },
  terminee: { label: "Terminée", className: "badge-muted" },
  annulee: { label: "Annulée", className: "badge-destructive" },
};

const paymentLabels = {
  carte: "Carte bancaire",
  especes: "Espèces",
  mobile_money: "Mobile Money",
};

const Reservations = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const filteredReservations = reservations.filter((reservation) => {
    const matchesSearch =
      reservation.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.pickup.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      selectedStatus === "all" || reservation.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    en_attente: reservations.filter((r) => r.status === "en_attente").length,
    affectee: reservations.filter((r) => r.status === "affectee").length,
    en_cours: reservations.filter((r) => r.status === "en_cours").length,
    terminee: reservations.filter((r) => r.status === "terminee").length,
    annulee: reservations.filter((r) => r.status === "annulee").length,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">Réservations</h1>
            <p className="text-muted-foreground mt-1">
              Gérez les courses en temps réel
            </p>
          </div>
          <Button variant="gold">
            <Plus className="w-4 h-4 mr-2" />
            Nouvelle réservation
          </Button>
        </motion.div>

        {/* Status Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-5 gap-3"
        >
          {Object.entries(statusCounts).map(([status, count], index) => (
            <motion.div
              key={status}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              onClick={() => setSelectedStatus(status)}
              className={cn(
                "glass-card p-4 text-center cursor-pointer transition-all",
                selectedStatus === status && "ring-2 ring-primary"
              )}
            >
              <p className="text-2xl font-bold text-foreground">{count}</p>
              <p
                className={cn(
                  "text-xs mt-1",
                  statusConfig[status as keyof typeof statusConfig]?.className
                )}
              >
                {statusConfig[status as keyof typeof statusConfig]?.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par ID, client ou adresse..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant={selectedStatus === "all" ? "default" : "outline"}
              onClick={() => setSelectedStatus("all")}
            >
              Toutes les réservations
            </Button>
          </div>
        </motion.div>

        {/* Reservations List */}
        <div className="space-y-4">
          {filteredReservations.map((reservation, index) => (
            <motion.div
              key={reservation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="glass-card-hover p-5"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                {/* Left Section - Main Info */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm text-muted-foreground">
                        {reservation.id}
                      </span>
                      <span
                        className={cn(
                          statusConfig[reservation.status as keyof typeof statusConfig]
                            ?.className
                        )}
                      >
                        {
                          statusConfig[reservation.status as keyof typeof statusConfig]
                            ?.label
                        }
                      </span>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 lg:hidden">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          Voir détails
                        </DropdownMenuItem>
                        {reservation.status === "en_attente" && (
                          <DropdownMenuItem>
                            <UserPlus className="w-4 h-4 mr-2" />
                            Affecter chauffeur
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Modifier
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <XCircle className="w-4 h-4 mr-2" />
                          Annuler
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* Route */}
                  <div className="flex items-start gap-3">
                    <div className="flex flex-col items-center gap-1 pt-1">
                      <div className="w-3 h-3 rounded-full bg-success" />
                      <div className="w-0.5 h-8 bg-border" />
                      <div className="w-3 h-3 rounded-full bg-destructive" />
                    </div>
                    <div className="flex-1 space-y-3">
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {reservation.pickup.address}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                          <Calendar className="w-3 h-3" />
                          <span>
                            {new Date(reservation.pickup.time).toLocaleDateString("fr-FR", {
                              day: "numeric",
                              month: "short",
                            })}
                          </span>
                          <Clock className="w-3 h-3 ml-2" />
                          <span>
                            {new Date(reservation.pickup.time).toLocaleTimeString("fr-FR", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {reservation.dropoff.address}
                        </p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                          <span>{reservation.distance}</span>
                          <span>•</span>
                          <span>~{reservation.estimatedTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Client & Driver */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {reservation.client.name}
                        </p>
                        <p className="text-xs text-muted-foreground">Client</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                        <Car className="w-4 h-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={cn(
                            "text-sm font-medium truncate",
                            reservation.driver
                              ? "text-foreground"
                              : "text-warning"
                          )}
                        >
                          {reservation.driver?.name || "Non affecté"}
                        </p>
                        <p className="text-xs text-muted-foreground">Chauffeur</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Section - Amount & Actions */}
                <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-start gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-border lg:pl-6">
                  <div className="text-left lg:text-right">
                    <p className="text-2xl font-bold text-primary">{reservation.amount}</p>
                    <p className="text-xs text-muted-foreground">
                      {paymentLabels[reservation.paymentMethod as keyof typeof paymentLabels]}
                    </p>
                  </div>
                  <div className="hidden lg:flex flex-col gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      Détails
                    </Button>
                    {reservation.status === "en_attente" && (
                      <Button variant="gold" size="sm">
                        <UserPlus className="w-4 h-4 mr-2" />
                        Affecter
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Reservations;
