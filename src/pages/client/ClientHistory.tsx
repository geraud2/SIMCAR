import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  MapPin,
  Star,
  Download,
  Filter,
  ChevronLeft,
  CreditCard,
  Check,
  ChevronRight,
  Navigation,
  Car,
  Users,
  CalendarDays,
  Euro,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ClientLayout } from "@/components/layout/ClientLayout";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const vehicleTypes = [
  {
    id: "berline",
    name: "Berline Premium",
    description: "Mercedes Classe E, BMW Série 5 ou équivalent",
    capacity: 3,
    luggage: 3,
    price: "45€",
    icon: "🚗",
    color: "from-blue-500 to-cyan-400",
  },
  {
    id: "suv",
    name: "SUV Prestige",
    description: "BMW X5, Mercedes GLE ou équivalent",
    capacity: 4,
    luggage: 5,
    price: "54€",
    icon: "🚙",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "van",
    name: "Van Luxe",
    description: "Mercedes Classe V ou équivalent",
    capacity: 7,
    luggage: 8,
    price: "59€",
    icon: "🚐",
    color: "from-amber-500 to-orange-500",
  },
];

const rides = [
  {
    id: 1,
    date: "22 Déc 2024",
    time: "14:30",
    from: "Aéroport CDG Terminal 2E",
    to: "Paris 8ème - Champs Élysées",
    price: "85€",
    status: "completed",
    driver: "Jean-Pierre M.",
    rating: 5,
    vehicle: "Mercedes Classe E",
    duration: "45 min",
    distance: "28 km"
  },
  {
    id: 2,
    date: "21 Déc 2024",
    time: "09:15",
    from: "Gare de Lyon",
    to: "La Défense - Grande Arche",
    price: "45€",
    status: "completed",
    driver: "Mohamed A.",
    rating: 5,
    vehicle: "BMW Série 5",
    duration: "25 min",
    distance: "12 km"
  },
  {
    id: 3,
    date: "20 Déc 2024",
    time: "18:00",
    from: "Opéra Garnier",
    to: "Neuilly-sur-Seine",
    price: "35€",
    status: "completed",
    driver: "Sophie L.",
    rating: 4,
    vehicle: "Audi A6",
    duration: "20 min",
    distance: "8 km"
  },
  {
    id: 4,
    date: "18 Déc 2024",
    time: "07:30",
    from: "Paris 16ème",
    to: "Aéroport Orly",
    price: "55€",
    status: "cancelled",
    driver: "-",
    rating: null,
    vehicle: "-",
    duration: "35 min",
    distance: "18 km"
  },
  {
    id: 5,
    date: "15 Déc 2024",
    time: "20:45",
    from: "Restaurant Le Meurice",
    to: "Hôtel Plaza Athénée",
    price: "25€",
    status: "completed",
    driver: "Pierre D.",
    rating: 5,
    vehicle: "Mercedes Classe S",
    duration: "15 min",
    distance: "3 km"
  },
];

const ClientHistory = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    pickup: "",
    destination: "",
    date: "",
    time: "",
    vehicleType: "berline",
    passengers: "1",
  });

  const selectedVehicle = vehicleTypes.find((v) => v.id === formData.vehicleType);
  const estimatedPrice = selectedVehicle?.price || "45€";

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      toast.success("Réservation confirmée avec succès", {
        description: "Votre chauffeur vous contactera dans quelques instants.",
        icon: <Sparkles className="h-5 w-5" />,
        duration: 4000,
      });
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <ClientLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center justify-center gap-3 mb-6"
            >
              <div className="p-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg">
                <Navigation className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                Historique des <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">courses</span>
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto"
            >
              Retrouvez le détail de tous vos trajets passés
            </motion.p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-xl p-4 border border-gray-700 backdrop-blur-sm">
              <div className="text-sm text-blue-400 font-medium">Courses totales</div>
              <div className="text-2xl font-bold text-white mt-1">4</div>
            </div>
            <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-xl p-4 border border-gray-700 backdrop-blur-sm">
              <div className="text-sm text-emerald-400 font-medium">Montant total</div>
              <div className="text-2xl font-bold text-white mt-1">190€</div>
            </div>
            <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-xl p-4 border border-gray-700 backdrop-blur-sm">
              <div className="text-sm text-amber-400 font-medium">Note moyenne</div>
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold text-white">4.8</div>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
          >
            <div className="flex items-center gap-3">
              <Select defaultValue="all">
                <SelectTrigger className="w-40 bg-gray-800/50 border-gray-700 text-white">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-gray-400" />
                    <SelectValue placeholder="Filtrer" />
                  </div>
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700 text-white">
                  <SelectItem value="all">Toutes les courses</SelectItem>
                  <SelectItem value="completed">Terminées</SelectItem>
                  <SelectItem value="cancelled">Annulées</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                variant="outline" 
                className="bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-700 hover:text-white"
              >
                <Download className="h-4 w-4 mr-2" />
                Exporter
              </Button>
            </div>
          </motion.div>

          {/* Rides List */}
          <div className="space-y-4">
            {rides.map((ride, index) => (
              <motion.div
                key={ride.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={cn(
                  "border-0 shadow-lg overflow-hidden backdrop-blur-xl",
                  ride.status === "completed" 
                    ? "bg-gradient-to-br from-gray-900/80 via-gray-800/80 to-gray-900/80" 
                    : "bg-gradient-to-br from-gray-800/50 to-gray-900/50"
                )}>
                  <div className="p-0">
                    <div className="flex flex-col lg:flex-row">
                      {/* Date & Status Column */}
                      <div className={cn(
                        "lg:w-48 p-6 flex flex-col justify-center border-r border-gray-700",
                        ride.status === "completed" 
                          ? "bg-gradient-to-b from-emerald-500/10 to-emerald-600/10" 
                          : "bg-gradient-to-b from-red-500/10 to-red-600/10"
                      )}>
                        <div className="flex items-center gap-3 mb-4">
                          <div className={cn(
                            "p-3 rounded-xl backdrop-blur-sm",
                            ride.status === "completed" 
                              ? "bg-emerald-500/20 text-emerald-400" 
                              : "bg-red-500/20 text-red-400"
                          )}>
                            <Clock className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="font-bold text-lg text-white">{ride.date}</div>
                            <div className="text-sm text-gray-400">{ride.time}</div>
                          </div>
                        </div>
                        <Badge 
                          className={cn(
                            "w-fit font-medium backdrop-blur-sm",
                            ride.status === "completed" 
                              ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border-emerald-500/30" 
                              : "bg-red-500/20 text-red-400 hover:bg-red-500/30 border-red-500/30"
                          )}
                        >
                          {ride.status === "completed" ? "Terminée" : "Annulée"}
                        </Badge>
                      </div>

                      {/* Main Content */}
                      <div className="flex-1 p-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          {/* Route */}
                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <div className="mt-1">
                                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                                <div className="w-0.5 h-6 bg-emerald-500/30 mx-auto" />
                                <div className="w-3 h-3 rounded-full bg-blue-500" />
                              </div>
                              <div className="space-y-4">
                                <div>
                                  <div className="text-xs text-gray-500 uppercase font-medium mb-1">Départ</div>
                                  <div className="font-medium text-white flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-emerald-500" />
                                    {ride.from}
                                  </div>
                                </div>
                                <div>
                                  <div className="text-xs text-gray-500 uppercase font-medium mb-1">Arrivée</div>
                                  <div className="font-medium text-white flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-blue-500" />
                                    {ride.to}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Details */}
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <div className="text-xs text-gray-500 uppercase font-medium mb-1">Durée</div>
                                <div className="font-medium text-white">{ride.duration}</div>
                              </div>
                              <div>
                                <div className="text-xs text-gray-500 uppercase font-medium mb-1">Distance</div>
                                <div className="font-medium text-white">{ride.distance}</div>
                              </div>
                            </div>
                            
                            {ride.status === "completed" && (
                              <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/20">
                                <div className="flex items-center gap-2">
                                  <Users className="h-4 w-4 text-amber-400" />
                                  <span className="text-sm font-medium text-white">{ride.driver}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <Star 
                                      key={star} 
                                      className={cn(
                                        "h-3 w-3",
                                        star <= (ride.rating || 0) 
                                          ? "fill-amber-400 text-amber-400" 
                                          : "text-gray-600"
                                      )} 
                                    />
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Footer */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6 pt-6 border-t border-gray-700">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-gradient-to-r from-gray-800 to-gray-900">
                              <Car className="h-4 w-4 text-gray-400" />
                            </div>
                            <div>
                              <div className="text-xs text-gray-500">Véhicule</div>
                              <div className="font-medium text-white">{ride.vehicle}</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between sm:justify-end gap-4">
                            <div className="text-right">
                              <div className="text-xs text-gray-500">Montant</div>
                              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                                {ride.price}
                              </div>
                            </div>
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="border-gray-700 bg-gray-800/50 text-gray-300 hover:bg-gray-700 hover:text-white"
                            >
                              Détails
                              <ChevronRight className="h-4 w-4 ml-2" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center pt-8"
          >
            <Button 
              variant="outline" 
              className="border-gray-700 bg-gray-800/50 text-gray-300 hover:bg-gray-700 hover:text-white px-8"
            >
              Charger plus de courses
            </Button>
          </motion.div>
        </div>
      </div>
    </ClientLayout>
  );
};

export default ClientHistory;