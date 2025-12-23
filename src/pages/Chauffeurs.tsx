import { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Plus,
  MoreVertical,
  Phone,
  Mail,
  Car,
  Star,
  MapPin,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const chauffeurs = [
  {
    id: 1,
    name: "Jean Martin",
    email: "jean.martin@simcar.com",
    phone: "+33 6 11 22 33 44",
    vehicle: "Tesla Model S",
    licensePlate: "AB-123-CD",
    rating: 4.9,
    totalRides: 1248,
    revenue: "42,580€",
    status: "online",
    currentLocation: "Paris 16ème",
    joinDate: "2022-03-15",
  },
  {
    id: 2,
    name: "Sophie Leclerc",
    email: "sophie.l@simcar.com",
    phone: "+33 6 55 66 77 88",
    vehicle: "Mercedes Classe E",
    licensePlate: "EF-456-GH",
    rating: 4.8,
    totalRides: 986,
    revenue: "35,420€",
    status: "online",
    currentLocation: "La Défense",
    joinDate: "2022-06-20",
  },
  {
    id: 3,
    name: "Marc Durand",
    email: "marc.d@simcar.com",
    phone: "+33 6 99 88 77 66",
    vehicle: "BMW Série 5",
    licensePlate: "IJ-789-KL",
    rating: 4.7,
    totalRides: 754,
    revenue: "28,960€",
    status: "busy",
    currentLocation: "Aéroport CDG",
    joinDate: "2022-09-10",
  },
  {
    id: 4,
    name: "Claire Fontaine",
    email: "claire.f@simcar.com",
    phone: "+33 7 12 34 56 78",
    vehicle: "Audi A6",
    licensePlate: "MN-012-OP",
    rating: 4.9,
    totalRides: 632,
    revenue: "24,180€",
    status: "offline",
    currentLocation: "-",
    joinDate: "2023-01-05",
  },
  {
    id: 5,
    name: "Antoine Rousseau",
    email: "antoine.r@simcar.com",
    phone: "+33 6 44 33 22 11",
    vehicle: "Lexus ES",
    licensePlate: "QR-345-ST",
    rating: 4.6,
    totalRides: 421,
    revenue: "16,840€",
    status: "pending",
    currentLocation: "-",
    joinDate: "2023-08-22",
  },
];

const statusConfig = {
  online: { label: "En ligne", className: "badge-success", icon: CheckCircle },
  offline: { label: "Hors ligne", className: "badge-muted", icon: XCircle },
  busy: { label: "En course", className: "badge-info", icon: Clock },
  pending: { label: "En attente", className: "badge-warning", icon: Clock },
};

const Chauffeurs = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const filteredChauffeurs = chauffeurs.filter((chauffeur) => {
    const matchesSearch =
      chauffeur.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chauffeur.vehicle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "all" || chauffeur.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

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
            <h1 className="text-3xl font-bold text-foreground">Chauffeurs</h1>
            <p className="text-muted-foreground mt-1">
              {chauffeurs.filter((c) => c.status === "online").length} chauffeurs en ligne sur{" "}
              {chauffeurs.length}
            </p>
          </div>
          <Button variant="gold">
            <Plus className="w-4 h-4 mr-2" />
            Ajouter un chauffeur
          </Button>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher un chauffeur ou véhicule..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {["all", "online", "busy", "offline", "pending"].map((status) => (
                <Button
                  key={status}
                  variant={selectedStatus === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus(status)}
                >
                  {status === "all" && "Tous"}
                  {status !== "all" &&
                    statusConfig[status as keyof typeof statusConfig]?.label}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Chauffeurs Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                    Chauffeur
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground hidden md:table-cell">
                    Véhicule
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground hidden lg:table-cell">
                    Localisation
                  </th>
                  <th className="text-center p-4 text-sm font-medium text-muted-foreground">
                    Statut
                  </th>
                  <th className="text-center p-4 text-sm font-medium text-muted-foreground hidden sm:table-cell">
                    Note
                  </th>
                  <th className="text-right p-4 text-sm font-medium text-muted-foreground hidden lg:table-cell">
                    Courses
                  </th>
                  <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                    Revenus
                  </th>
                  <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredChauffeurs.map((chauffeur, index) => {
                  const StatusIcon =
                    statusConfig[chauffeur.status as keyof typeof statusConfig]?.icon;
                  return (
                    <motion.tr
                      key={chauffeur.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index }}
                      className="table-row-hover"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0">
                            <span className="text-sm font-semibold text-foreground">
                              {chauffeur.name.split(" ").map((n) => n[0]).join("")}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-foreground truncate">
                              {chauffeur.name}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                              {chauffeur.phone}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden md:table-cell">
                        <div className="flex items-center gap-2">
                          <Car className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm text-foreground">{chauffeur.vehicle}</p>
                            <p className="text-xs text-muted-foreground">
                              {chauffeur.licensePlate}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden lg:table-cell">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{chauffeur.currentLocation}</span>
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1",
                            statusConfig[chauffeur.status as keyof typeof statusConfig]
                              ?.className
                          )}
                        >
                          {StatusIcon && <StatusIcon className="w-3 h-3" />}
                          <span className="hidden sm:inline">
                            {
                              statusConfig[chauffeur.status as keyof typeof statusConfig]
                                ?.label
                            }
                          </span>
                        </span>
                      </td>
                      <td className="p-4 text-center hidden sm:table-cell">
                        <div className="flex items-center justify-center gap-1">
                          <Star className="w-4 h-4 text-primary fill-primary" />
                          <span className="font-medium text-foreground">
                            {chauffeur.rating}
                          </span>
                        </div>
                      </td>
                      <td className="p-4 text-right hidden lg:table-cell">
                        <span className="text-foreground">{chauffeur.totalRides}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="font-semibold text-primary">{chauffeur.revenue}</span>
                      </td>
                      <td className="p-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              Voir le profil
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="w-4 h-4 mr-2" />
                              Modifier
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Supprimer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Chauffeurs;
