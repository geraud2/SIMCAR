import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navigation, Clock, MapPin, Phone, MessageSquare, Check, X, Star, Car, Users, DollarSign, Target, AlertCircle, ChevronRight, Calendar, Zap, Shield } from "lucide-react";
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
  estimatedPrice: "75€",
  vehicleType: "Mercedes Classe E",
  passengers: 2,
  luggage: 3,
  clientRating: 4.9
};

const upcomingRides = [
  {
    id: 2,
    client: "Pierre Martin",
    phone: "+33 6 12 34 56 78",
    pickup: "Gare du Nord, Paris 10ème",
    destination: "La Défense - Grande Arche",
    time: "16:30",
    date: "Aujourd'hui",
    price: "45€",
    distance: "12 km",
    passengers: 3,
    vehicleType: "BMW Série 5"
  },
  {
    id: 3,
    client: "Sophie Dubois",
    phone: "+33 6 87 65 43 21",
    pickup: "Opéra Garnier, Paris 9ème",
    destination: "Neuilly-sur-Seine",
    time: "18:00",
    date: "Aujourd'hui",
    price: "35€",
    distance: "8 km",
    passengers: 1,
    vehicleType: "Audi A6"
  },
];

const completedRides = [
  {
    id: 4,
    client: "Jean Dupont",
    phone: "+33 6 98 76 54 32",
    pickup: "Paris 16ème - Avenue Foch",
    destination: "Aéroport d'Orly Terminal 4",
    time: "09:15",
    date: "Hier",
    price: "55€",
    rating: 5,
    distance: "18 km",
    duration: "35 min"
  },
  {
    id: 5,
    client: "Emma Wilson",
    phone: "+33 6 23 45 67 89",
    pickup: "Tour Eiffel, Paris 7ème",
    destination: "Le Marais, Paris 4ème",
    time: "11:30",
    date: "Hier",
    price: "25€",
    rating: 5,
    distance: "5 km",
    duration: "15 min"
  },
];

const DriverRides = () => {
  const [currentTab, setCurrentTab] = useState("active");
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);

  const handleCancelRide = () => {
    setShowCancelModal(true);
  };

  const handleCompleteRide = () => {
    setShowCompleteModal(true);
  };

  const statusSteps = [
    { id: "accepted", label: "Acceptée", icon: Check },
    { id: "pickup", label: "Prise en charge", icon: Navigation },
    { id: "en_route", label: "En route", icon: Car },
    { id: "completed", label: "Terminée", icon: Target },
  ];

  return (
    <DriverLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                  Mes <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">courses</span>
                </h1>
                <p className="text-lg text-gray-600 mt-2">Gérez toutes vos courses en temps réel</p>
              </div>
              <Badge className="bg-gradient-to-r from-emerald-500 to-green-400 text-white border-0 px-4 py-2 text-sm shadow-lg">
                <div className="flex items-center gap-2">
                  <Car className="h-4 w-4" />
                  1 course active
                </div>
              </Badge>
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
              <TabsList className="grid grid-cols-3 w-full bg-gradient-to-r from-gray-100 to-gray-50 p-1 rounded-xl border border-gray-200">
                <TabsTrigger 
                  value="active" 
                  className="data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-gray-900 rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <Navigation className="h-4 w-4" />
                    En cours
                  </div>
                </TabsTrigger>
                <TabsTrigger 
                  value="upcoming" 
                  className="data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-gray-900 rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    À venir
                    <Badge className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white ml-1">
                      {upcomingRides.length}
                    </Badge>
                  </div>
                </TabsTrigger>
                <TabsTrigger 
                  value="completed" 
                  className="data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-gray-900 rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4" />
                    Terminées
                  </div>
                </TabsTrigger>
              </TabsList>

              {/* Contenu de l'onglet Actif */}
              <TabsContent value="active" className="mt-6">
                {activeRide && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Carte de la course active */}
                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-green-400/20 blur-xl opacity-30 rounded-3xl" />
                      <Card className="relative bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
                        <CardContent className="p-6">
                          {/* En-tête */}
                          <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-400">
                                <Target className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <h2 className="text-xl font-bold text-gray-900">Course en cours</h2>
                                <p className="text-sm text-gray-600">ID #{activeRide.id}</p>
                              </div>
                            </div>
                            <Badge className="bg-gradient-to-r from-emerald-500 to-green-400 text-white border-0">
                              Active
                            </Badge>
                          </div>

                          {/* Informations client */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-100">
                            <div className="flex items-center gap-4">
                              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-green-400 flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-xl">ML</span>
                              </div>
                              <div>
                                <div className="font-bold text-lg text-gray-900">{activeRide.client}</div>
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                  <div className="flex items-center gap-1">
                                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                    {activeRide.clientRating}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Users className="h-3 w-3" />
                                    {activeRide.passengers} pers.
                                  </div>
                                  <div>{activeRide.vehicleType}</div>
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button 
                                variant="outline" 
                                size="icon" 
                                className="border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                                onClick={() => window.location.href = `sms:${activeRide.phone}`}
                              >
                                <MessageSquare className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="icon" 
                                className="border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                                onClick={() => window.location.href = `tel:${activeRide.phone}`}
                              >
                                <Phone className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>

                          {/* Barre de progression du statut */}
                          <div className="mb-8">
                            <div className="flex items-center justify-between mb-4">
                              {statusSteps.map((step, index) => (
                                <div key={step.id} className="relative flex flex-col items-center">
                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                    step.id === 'accepted' || step.id === 'pickup' 
                                      ? 'bg-gradient-to-r from-emerald-500 to-green-400 text-white shadow-lg' 
                                      : 'bg-gray-200 text-gray-400'
                                  }`}>
                                    <step.icon className="h-5 w-5" />
                                  </div>
                                  <div className={`text-xs font-medium mt-2 ${
                                    step.id === 'accepted' || step.id === 'pickup' 
                                      ? 'text-emerald-600' 
                                      : 'text-gray-500'
                                  }`}>
                                    {step.label}
                                  </div>
                                  {index < statusSteps.length - 1 && (
                                    <div className={`absolute top-5 left-full w-full h-0.5 ${
                                      step.id === 'accepted' ? 'bg-gradient-to-r from-emerald-500 to-green-400' : 'bg-gray-200'
                                    }`} />
                                  )}
                                </div>
                              ))}
                            </div>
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
                                  {activeRide.pickup}
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center pl-1.5">
                              <div className="flex flex-col items-center">
                                <div className="w-0.5 h-3 bg-gray-300" />
                                <div className="w-2 h-2 rounded-full border border-gray-300" />
                                <div className="w-0.5 h-3 bg-gray-300" />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm text-gray-500">Distance</div>
                                <div className="font-medium text-gray-900">{activeRide.distance}</div>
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
                                  {activeRide.destination}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Informations ETA et prix */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                            <div className="flex items-center gap-6">
                              <div className="flex items-center gap-2 text-gray-700">
                                <Clock className="h-5 w-5 text-blue-500" />
                                <div>
                                  <div className="text-xs text-gray-500">Arrivée estimée</div>
                                  <div className="font-bold text-gray-900">{activeRide.eta}</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 text-gray-700">
                                <DollarSign className="h-5 w-5 text-amber-500" />
                                <div>
                                  <div className="text-xs text-gray-500">Prix estimé</div>
                                  <div className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
                                    {activeRide.estimatedPrice}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <Button
                              variant="outline"
                              className="border-red-300 text-red-600 hover:bg-red-50 hover:text-red-700 hover:border-red-400"
                              onClick={handleCancelRide}
                            >
                              <X className="h-4 w-4 mr-2" />
                              Annuler la course
                            </Button>
                            <Button 
                              className="bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-600 hover:to-green-500 text-white shadow-lg"
                              onClick={handleCompleteRide}
                            >
                              <Check className="h-4 w-4 mr-2" />
                              Marquer comme terminée
                            </Button>
                          </div>

                          {/* Navigation */}
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <Button 
                              className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white shadow-lg"
                              onClick={() => window.open('https://maps.google.com', '_blank')}
                            >
                              <Navigation className="h-4 w-4 mr-2" />
                              Ouvrir dans Google Maps
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Quick Actions pour les courses actives */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Card className="bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400">
                              <Clock className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">Temps estimé</div>
                              <div className="text-sm text-gray-600">Arrivée dans {activeRide.eta}</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-400">
                              <Shield className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">Assistance</div>
                              <div className="text-sm text-gray-600">Support 24h/24 disponible</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </motion.div>
                )}
              </TabsContent>

              {/* Contenu de l'onglet À venir */}
              <TabsContent value="upcoming" className="mt-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {upcomingRides.map((ride, index) => (
                    <motion.div
                      key={ride.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.005 }}
                      className="relative group"
                    >
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-cyan-400/20 blur rounded-xl opacity-0 group-hover:opacity-30 transition-opacity" />
                      <Card className="relative bg-white rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all overflow-hidden">
                        <CardContent className="p-5">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg">
                                <Users className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <div className="flex items-center gap-3 mb-2">
                                  <h3 className="font-bold text-lg text-gray-900">{ride.client}</h3>
                                  <Badge className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-xs">
                                    {ride.date}
                                  </Badge>
                                </div>
                                <div className="space-y-1 text-sm text-gray-600">
                                  <div className="flex items-center gap-2">
                                    <MapPin className="h-3 w-3 text-emerald-500" />
                                    <span className="font-medium">{ride.pickup}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <ChevronRight className="h-3 w-3 text-gray-400" />
                                    <MapPin className="h-3 w-3 text-blue-500" />
                                    <span className="font-medium">{ride.destination}</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-4 mt-3 text-sm">
                                  <span className="flex items-center gap-1">
                                    <Users className="h-3 w-3" />
                                    {ride.passengers} pers.
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {ride.time}
                                  </span>
                                  <span>{ride.vehicleType}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-3">
                              <div className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
                                {ride.price}
                              </div>
                              <div className="flex gap-2">
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  className="border-gray-300 hover:border-gray-400"
                                  onClick={() => window.location.href = `tel:${ride.phone}`}
                                >
                                  <Phone className="h-3 w-3 mr-1" />
                                  Appeler
                                </Button>
                                <Button 
                                  size="sm"
                                  className="bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-600 hover:to-green-500 text-white"
                                >
                                  Détails
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>

              {/* Contenu de l'onglet Terminées */}
              <TabsContent value="completed" className="mt-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {completedRides.map((ride, index) => (
                    <motion.div
                      key={ride.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.005 }}
                      className="relative group"
                    >
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 to-green-400/20 blur rounded-xl opacity-0 group-hover:opacity-30 transition-opacity" />
                      <Card className="relative bg-white rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all overflow-hidden">
                        <CardContent className="p-5">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div className="flex items-start gap-4">
                              <div className="relative">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-400 flex items-center justify-center shadow-lg">
                                  <Check className="h-6 w-6 text-white" />
                                </div>
                                <div className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-md">
                                  <div className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full text-xs font-bold text-white">
                                    <Star className="h-3 w-3 fill-current" />
                                    {ride.rating}
                                  </div>
                                </div>
                              </div>
                              <div>
                                <div className="flex items-center gap-3 mb-2">
                                  <h3 className="font-bold text-lg text-gray-900">{ride.client}</h3>
                                  <Badge className="bg-gradient-to-r from-emerald-500 to-green-400 text-white text-xs">
                                    {ride.date}
                                  </Badge>
                                </div>
                                <div className="space-y-1 text-sm text-gray-600">
                                  <div className="flex items-center gap-2">
                                    <MapPin className="h-3 w-3 text-emerald-500" />
                                    <span className="font-medium">{ride.pickup}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <ChevronRight className="h-3 w-3 text-gray-400" />
                                    <MapPin className="h-3 w-3 text-blue-500" />
                                    <span className="font-medium">{ride.destination}</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-4 mt-3 text-sm">
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {ride.time}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Navigation className="h-3 w-3" />
                                    {ride.duration}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    {ride.distance}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-3">
                              <div className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
                                {ride.price}
                              </div>
                              <div className="flex gap-2">
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  className="border-gray-300 hover:border-gray-400"
                                >
                                  <MessageSquare className="h-3 w-3 mr-1" />
                                  Réévaluer
                                </Button>
                                <Button 
                                  size="sm"
                                  className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white"
                                >
                                  Voir détails
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>

      {/* Modal d'annulation */}
      <AnimatePresence>
        {showCancelModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-red-100 text-red-600">
                  <AlertCircle className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Annuler la course</h3>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600 mb-4">Êtes-vous sûr de vouloir annuler cette course ? Cette action est irréversible.</p>
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm text-red-700">
                    <strong>Note :</strong> L'annulation fréquente de courses peut affecter votre note de conducteur.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowCancelModal(false)}
                >
                  Retour
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-red-500 to-orange-400 hover:from-red-600 hover:to-orange-500 text-white"
                  onClick={() => {
                    // Logique d'annulation
                    setShowCancelModal(false);
                  }}
                >
                  Confirmer l'annulation
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de complétion */}
      <AnimatePresence>
        {showCompleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Course terminée</h3>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600 mb-4">Confirmez-vous l'achèvement de la course avec {activeRide.client} ?</p>
                <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Montant à facturer :</span>
                    <span className="text-2xl font-bold text-emerald-600">{activeRide.estimatedPrice}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Le client pourra évaluer votre service après confirmation.</p>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowCompleteModal(false)}
                >
                  Revenir
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-600 hover:to-green-500 text-white"
                  onClick={() => {
                    // Logique de complétion
                    setShowCompleteModal(false);
                  }}
                >
                  Confirmer la fin
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </DriverLayout>
  );
};

export default DriverRides;