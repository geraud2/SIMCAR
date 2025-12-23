import { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  MoreVertical,
  Phone,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const clients = [
  {
    id: 1,
    name: "Marie Dupont",
    email: "marie.dupont@email.com",
    phone: "+33 6 12 34 56 78",
    location: "Paris 8ème",
    totalRides: 48,
    totalSpent: "1,840€",
    lastRide: "2024-01-15",
    status: "active",
    joinDate: "2023-06-12",
  },
  {
    id: 2,
    name: "Pierre Lambert",
    email: "p.lambert@gmail.com",
    phone: "+33 6 98 76 54 32",
    location: "La Défense",
    totalRides: 125,
    totalSpent: "4,920€",
    lastRide: "2024-01-16",
    status: "active",
    joinDate: "2022-11-03",
  },
  {
    id: 3,
    name: "Léa Bernard",
    email: "lea.b@outlook.com",
    phone: "+33 7 11 22 33 44",
    location: "Montmartre",
    totalRides: 12,
    totalSpent: "380€",
    lastRide: "2024-01-10",
    status: "inactive",
    joinDate: "2023-12-01",
  },
  {
    id: 4,
    name: "Thomas Moreau",
    email: "thomas.m@company.fr",
    phone: "+33 6 55 44 33 22",
    location: "Neuilly",
    totalRides: 89,
    totalSpent: "3,560€",
    lastRide: "2024-01-16",
    status: "active",
    joinDate: "2023-02-18",
  },
  {
    id: 5,
    name: "Emma Petit",
    email: "emma.petit@email.fr",
    phone: "+33 7 99 88 77 66",
    location: "Saint-Germain",
    totalRides: 5,
    totalSpent: "145€",
    lastRide: "2024-01-08",
    status: "blocked",
    joinDate: "2023-11-20",
  },
];

const Clients = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const filteredClients = clients.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "all" || client.status === selectedStatus;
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
            <h1 className="text-3xl font-bold text-foreground">Clients</h1>
            <p className="text-muted-foreground mt-1">
              Gérez vos {clients.length} clients inscrits
            </p>
          </div>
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
                placeholder="Rechercher un client..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={selectedStatus === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedStatus("all")}
              >
                Tous
              </Button>
              <Button
                variant={selectedStatus === "active" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedStatus("active")}
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                Actifs
              </Button>
              <Button
                variant={selectedStatus === "inactive" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedStatus("inactive")}
              >
                <XCircle className="w-4 h-4 mr-1" />
                Inactifs
              </Button>
              <Button
                variant={selectedStatus === "blocked" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedStatus("blocked")}
              >
                <Ban className="w-4 h-4 mr-1" />
                Bloqués
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Clients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredClients.map((client, index) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="glass-card-hover p-5"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <span className="text-lg font-semibold text-foreground">
                      {client.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{client.name}</h3>
                    <span
                      className={cn(
                        "text-xs",
                        client.status === "active" && "badge-success",
                        client.status === "inactive" && "badge-muted",
                        client.status === "blocked" && "badge-destructive"
                      )}
                    >
                      {client.status === "active" && "Actif"}
                      {client.status === "inactive" && "Inactif"}
                      {client.status === "blocked" && "Bloqué"}
                    </span>
                  </div>
                </div>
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
                      <Calendar className="w-4 h-4 mr-2" />
                      Historique courses
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Ban className="w-4 h-4 mr-2" />
                      Bloquer le client
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span className="truncate">{client.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{client.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{client.location}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-lg font-semibold text-foreground">{client.totalRides}</p>
                  <p className="text-xs text-muted-foreground">Courses</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-primary">{client.totalSpent}</p>
                  <p className="text-xs text-muted-foreground">Dépensé</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-foreground">
                    {new Date(client.lastRide).toLocaleDateString("fr-FR", {
                      day: "2-digit",
                      month: "short",
                    })}
                  </p>
                  <p className="text-xs text-muted-foreground">Dernière</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Clients;
