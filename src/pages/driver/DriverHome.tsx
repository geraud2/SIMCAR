import { motion } from "framer-motion";
import { Navigation, Clock, TrendingUp, Star, MapPin, Phone, Car, Users, DollarSign, Shield, Calendar, Zap, Target, ChevronRight, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DriverLayout } from "@/components/layout/DriverLayout";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useState } from "react";

const stats = [
  { label: "Courses aujourd'hui", value: "8", icon: Car, color: "from-blue-500 to-cyan-400", textColor: "text-blue-600" },
  { label: "Heures en ligne", value: "6h30", icon: Clock, color: "from-emerald-500 to-green-400", textColor: "text-emerald-600" },
  { label: "Gains du jour", value: "185€", icon: DollarSign, color: "from-amber-500 to-orange-400", textColor: "text-amber-600" },
  { label: "Note moyenne", value: "4.9", icon: Star, color: "from-purple-500 to-pink-400", textColor: "text-purple-600" },
];

const upcomingRides = [
  {
    id: 1,
    client: "Marie Laurent",
    rating: 4.9,
    phone: "+33 6 98 76 54 32",
    pickup: "15 Avenue Montaigne, Paris 8ème",
    destination: "Aéroport CDG Terminal 2F",
    time: "14:30",
    distance: "35 km",
    estimatedPrice: "75€",
    vehicleType: "Mercedes Classe E",
    status: "upcoming",
    passengers: 2,
    luggage: 3
  },
  {
    id: 2,
    client: "Pierre Dubois",
    rating: 4.7,
    phone: "+33 6 87 65 43 21",
    pickup: "Gare de Lyon, Paris 12ème",
    destination: "La Défense",
    time: "15:45",
    distance: "18 km",
    estimatedPrice: "42€",
    vehicleType: "BMW Série 5",
    status: "scheduled",
    passengers: 1,
    luggage: 2
  }
];

const quickActions = [
  { title: "Voir le planning", description: "Gérez vos réservations", icon: Calendar, color: "from-blue-500 to-cyan-400", path: "/driver/planning" },
  { title: "Historique courses", description: "Tous vos trajets", icon: Navigation, color: "from-emerald-500 to-green-400", path: "/driver/history" },
  { title: "Mes gains", description: "Statistiques financières", icon: TrendingUp, color: "from-amber-500 to-orange-400", path: "/driver/earnings" },
  { title: "Disponibilité", description: "Activer/Désactiver", icon: Zap, color: "from-purple-500 to-pink-400", path: "/driver/availability" },
];

const DriverHome = () => {
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [selectedRide, setSelectedRide] = useState<number | null>(null);
  const [declineReason, setDeclineReason] = useState("");

  const declineReasons = [
    "Trop éloigné",
    "Heure non disponible",
    "Trajet trop court",
    "Problème technique",
    "Autre raison"
  ];

  const handleDeclineClick = (rideId: number) => {
    setSelectedRide(rideId);
    setShowDeclineModal(true);
  };

  const handleDeclineConfirm = () => {
    // Logique de refus ici
    console.log("Course refusée:", selectedRide, "Raison:", declineReason);
    setShowDeclineModal(false);
    setDeclineReason("");
    setSelectedRide(null);
  };

  return (
    <DriverLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Header avec bienvenue */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                  Bonjour, <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Mohamed</span> 👋
                </h1>
                <p className="text-lg text-gray-600 mt-2">De nouvelles courses vous attendent</p>
              </div>
              <Badge className="bg-gradient-to-r from-emerald-500 to-green-400 text-white border-0 px-4 py-2 text-sm shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  En ligne • 2 nouvelles
                </div>
              </Badge>
            </div>
          </motion.div>

          {/* Statistiques */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative group"
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${stat.color} opacity-20 blur rounded-xl transition-all duration-300 group-hover:opacity-30`} />
                <Card className="relative bg-white/90 backdrop-blur-sm rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all overflow-hidden">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </div>
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                        <stat.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className={`text-xs font-medium ${stat.textColor} flex items-center gap-1`}>
                        <TrendingUp className="h-3 w-3" />
                        +12% vs hier
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Section principale */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Courses à venir - Design amélioré */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 shadow-lg">
                    <Target className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Courses à venir</h2>
                    <p className="text-sm text-gray-600">Acceptez ou refusez les nouvelles demandes</p>
                  </div>
                </div>
                <Badge className="bg-gradient-to-r from-amber-500 to-orange-400 text-white border-0 shadow-md">
                  2 nouvelles demandes
                </Badge>
              </div>

              {upcomingRides.map((ride, index) => (
                <motion.div
                  key={ride.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  whileHover={{ scale: 1.005 }}
                  className="relative group"
                >
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${
                    ride.status === 'upcoming' 
                      ? 'from-amber-500/20 to-orange-400/20' 
                      : 'from-blue-500/20 to-cyan-400/20'
                  } blur rounded-xl transition-all duration-300 group-hover:opacity-30`} />
                  
                  <Card className="relative bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all overflow-hidden">
                    <CardContent className="p-6">
                      {/* En-tête de la course */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-4">
                          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${
                            ride.status === 'upcoming' 
                              ? 'from-amber-500 to-orange-400' 
                              : 'from-blue-500 to-cyan-400'
                          } flex items-center justify-center shadow-lg`}>
                            <Users className="h-7 w-7 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className="font-bold text-xl text-gray-900">{ride.client}</h3>
                              <div className="flex items-center gap-1 px-2 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">
                                <Star className="h-3 w-3 fill-current" />
                                {ride.rating}
                              </div>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                {ride.passengers} pers.
                              </span>
                              <span className="flex items-center gap-1">
                                <span className="text-lg">🧳</span>
                                {ride.luggage} bag.
                              </span>
                              <span>{ride.vehicleType}</span>
                            </div>
                          </div>
                        </div>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                          onClick={() => window.location.href = `tel:${ride.phone}`}
                        >
                          <Phone className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Trajet détaillé */}
                      <div className="space-y-4 p-5 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 mb-6">
                        <div className="flex items-start gap-3">
                          <div className="mt-1">
                            <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm" />
                          </div>
                          <div className="flex-1">
                            <div className="text-xs text-gray-500 uppercase font-medium mb-1">Point de départ</div>
                            <div className="font-medium text-gray-900 flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-emerald-500" />
                              {ride.pickup}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center pl-1.5">
                          <div className="flex flex-col items-center">
                            <div className="w-0.5 h-3 bg-gray-300" />
                            <div className="w-2 h-2 rounded-full border border-gray-300" />
                            <div className="w-0.5 h-3 bg-gray-300" />
                          </div>
                          <div className="ml-4 flex-1">
                            <div className="text-xs text-gray-500 font-medium">Distance estimée</div>
                            <div className="font-medium text-gray-900">{ride.distance}</div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="mt-1">
                            <div className="w-3 h-3 rounded-full bg-blue-500 shadow-sm" />
                          </div>
                          <div className="flex-1">
                            <div className="text-xs text-gray-500 uppercase font-medium mb-1">Destination</div>
                            <div className="font-medium text-gray-900 flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-blue-500" />
                              {ride.destination}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Détails et actions */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-6">
                          <div className="flex items-center gap-2 text-gray-700">
                            <Clock className="h-5 w-5 text-gray-500" />
                            <span className="font-semibold">{ride.time}</span>
                          </div>
                          <div className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
                            {ride.estimatedPrice}
                          </div>
                        </div>

                        {/* Boutons d'action */}
                        <div className="flex gap-3">
                          <Button
                            variant="outline"
                            className="flex-1 sm:flex-none border-red-300 text-red-600 hover:bg-red-50 hover:text-red-700 hover:border-red-400"
                            onClick={() => handleDeclineClick(ride.id)}
                          >
                            <XCircle className="h-4 w-4 mr-2" />
                            Refuser
                          </Button>
                          <Button 
                            className="flex-1 sm:flex-none bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-600 hover:to-green-500 text-white shadow-lg"
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Accepter
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Sidebar - Actions et infos */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Actions rapides */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-400 shadow-lg">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Actions rapides</h2>
                </div>

                <div className="space-y-3">
                  {quickActions.map((action, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      whileHover={{ x: 5 }}
                    >
                      <Link to={action.path}>
                        <Card className="bg-white rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all cursor-pointer group">
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className={`p-3 rounded-xl bg-gradient-to-br ${action.color} shadow-md`}>
                                  <action.icon className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                  <div className="font-semibold text-gray-900">{action.title}</div>
                                  <div className="text-sm text-gray-600">{action.description}</div>
                                </div>
                              </div>
                              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" />
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Performance du jour */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-100 p-5 shadow-sm"
              >
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  Performance du jour
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">Acceptation</span>
                      <span className="text-sm font-semibold text-emerald-600">94%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-emerald-500 to-green-400 h-2 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">Courses terminées</span>
                      <span className="text-sm font-semibold text-blue-600">3/8</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full" style={{ width: '37.5%' }}></div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-blue-100">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">Gains estimés</div>
                      <div className="text-lg font-bold text-gray-900">185€</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Statut véhicule */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl border border-emerald-100 p-5 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-emerald-500 to-green-400 shadow-md">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Statut véhicule</div>
                    <div className="text-sm text-gray-600">Mercedes Classe E • AB-123-CD</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Niveau carburant</span>
                    <span className="font-semibold text-emerald-600">85%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Kilométrage</span>
                    <span className="font-semibold text-blue-600">45,320 km</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Prochain entretien</span>
                    <span className="font-semibold text-amber-600">1,200 km</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Barre de disponibilité */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 text-white overflow-hidden relative shadow-xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Prêt pour de nouvelles courses ?</h2>
                  <p className="text-gray-300">Activez votre disponibilité pour maximiser vos gains</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    variant="outline" 
                    className="bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white"
                  >
                    <Clock className="h-4 w-4 mr-2" />
                    Pause rapide
                  </Button>
                  <Button className="bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-600 hover:to-green-500 text-white shadow-lg px-8">
                    <Zap className="h-4 w-4 mr-2" />
                    Activer maintenant
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Modal de refus */}
        {showDeclineModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-red-100 text-red-600">
                  <AlertCircle className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Refuser la course</h3>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600 mb-4">Sélectionnez la raison du refus :</p>
                <div className="space-y-2">
                  {declineReasons.map((reason) => (
                    <label key={reason} className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                      <input
                        type="radio"
                        name="declineReason"
                        value={reason}
                        checked={declineReason === reason}
                        onChange={(e) => setDeclineReason(e.target.value)}
                        className="text-red-600"
                      />
                      <span className="text-gray-900">{reason}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setShowDeclineModal(false);
                    setDeclineReason("");
                  }}
                >
                  Annuler
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-red-500 to-orange-400 hover:from-red-600 hover:to-orange-500 text-white"
                  onClick={handleDeclineConfirm}
                  disabled={!declineReason}
                >
                  Confirmer le refus
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </DriverLayout>
  );
};

export default DriverHome;