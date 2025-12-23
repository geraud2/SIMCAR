import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  CalendarDays,
  Clock,
  Car,
  Users,
  ArrowRight,
  CreditCard,
  Check,
  ChevronLeft,
  Euro,
  Sparkles,
  Navigation,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ClientLayout } from "@/components/layout/ClientLayout";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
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

const ClientBooking = () => {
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

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center justify-center gap-3 mb-6"
            >
              <div className="p-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg">
                <Navigation className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                Réservation <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Premium</span>
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto"
            >
              Voyagez avec élégance et sérénité
            </motion.p>
          </div>

          {/* Progress Steps - Glass effect */}
          <div className="mb-12 lg:mb-16">
            <div className="flex items-center justify-center">
              {[1, 2, 3].map((num, i) => (
                <div key={num} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: num <= step ? 1 : 0.9 }}
                      className={cn(
                        "w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center font-semibold shadow-2xl backdrop-blur-sm",
                        num <= step 
                          ? "bg-gradient-to-br from-blue-500 to-cyan-400 text-white ring-4 ring-blue-500/30" 
                          : "bg-gray-800/50 text-gray-400 border border-gray-700"
                      )}
                    >
                      {num < step ? <Check className="h-7 w-7 sm:h-8 sm:w-8" /> : num}
                    </motion.div>
                    <span className="mt-3 text-sm sm:text-base font-medium text-gray-300 hidden sm:block">
                      {["Trajet", "Véhicule", "Confirmation"][i]}
                    </span>
                  </div>
                  {i < 2 && (
                    <div className="relative w-full h-1 mx-4 sm:mx-8 overflow-hidden">
                      <div className="absolute inset-0 bg-gray-800/50 rounded-full" />
                      <motion.div
                        className={cn(
                          "absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400",
                          num < step ? "w-full" : "w-0"
                        )}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* Étape 1 - Trajet */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="shadow-2xl border-0 overflow-hidden bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-xl">
                  <div className="p-6 sm:p-8 lg:p-12">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500">
                        <MapPin className="h-6 w-6 text-white" />
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                        Détails du trajet
                      </h2>
                    </div>

                    <div className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <Label className="text-base font-medium text-gray-200">Départ</Label>
                          <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="relative">
                              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-400" />
                              <Input
                                placeholder="Adresse de prise en charge"
                                value={formData.pickup}
                                onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
                                className="pl-12 h-14 bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <Label className="text-base font-medium text-gray-200">Destination</Label>
                          <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="relative">
                              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-purple-400" />
                              <Input
                                placeholder="Adresse d'arrivée"
                                value={formData.destination}
                                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                                className="pl-12 h-14 bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-purple-500 focus:ring-purple-500"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <Label className="text-base font-medium text-gray-200">Date</Label>
                          <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="relative">
                              <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-400" />
                              <Input
                                type="date"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                className="pl-12 h-14 bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-amber-500 focus:ring-amber-500"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <Label className="text-base font-medium text-gray-200">Heure</Label>
                          <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-purple-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="relative">
                              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-violet-400" />
                              <Input
                                type="time"
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                className="pl-12 h-14 bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-violet-500 focus:ring-violet-500"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Étape 2 - Véhicule */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="shadow-2xl border-0 overflow-hidden bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-xl">
                  <div className="p-6 sm:p-8 lg:p-12">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500">
                        <Car className="h-6 w-6 text-white" />
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                        Choisissez votre véhicule
                      </h2>
                    </div>

                    <RadioGroup
                      value={formData.vehicleType}
                      onValueChange={(v) => setFormData({ ...formData, vehicleType: v })}
                      className="space-y-6"
                    >
                      {vehicleTypes.map((vehicle) => (
                        <motion.label
                          key={vehicle.id}
                          whileHover={{ scale: 1.01 }}
                          className={cn(
                            "flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2",
                            formData.vehicleType === vehicle.id
                              ? "border-blue-500 bg-gradient-to-r from-gray-800/80 to-gray-900/80 shadow-lg"
                              : "border-gray-700 hover:border-gray-600 bg-gray-800/30"
                          )}
                        >
                          <RadioGroupItem 
                            value={vehicle.id} 
                            className="text-blue-500 data-[state=checked]:text-blue-500 mt-1"
                          />
                          <span className="text-5xl">{vehicle.icon}</span>
                          <div className="flex-1">
                            <div className="font-semibold text-xl text-white mb-2">
                              {vehicle.name}
                            </div>
                            <p className="text-gray-300 text-base mb-4">
                              {vehicle.description}
                            </p>
                            <div className="flex flex-wrap gap-6 text-sm text-gray-400">
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4" />
                                Jusqu'à {vehicle.capacity} passagers
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-lg">🧳</span>
                                {vehicle.luggage} bagages
                              </div>
                            </div>
                          </div>
                          <div className={cn(
                            "text-3xl font-bold",
                            formData.vehicleType === vehicle.id 
                              ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300"
                              : "text-gray-400"
                          )}>
                            {vehicle.price}
                          </div>
                        </motion.label>
                      ))}
                    </RadioGroup>

                    <div className="mt-10 max-w-xs">
                      <Label className="text-base font-medium text-gray-200 mb-3">Nombre de passagers</Label>
                      <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <Input
                          type="number"
                          min="1"
                          max="8"
                          value={formData.passengers}
                          onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                          className="relative h-14 bg-gray-800/50 border-gray-700 text-white focus:border-emerald-500 focus:ring-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Étape 3 - Confirmation */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="shadow-2xl border-0 overflow-hidden bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-xl">
                  <div className="p-6 sm:p-8 lg:p-12">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-3 rounded-xl bg-gradient-to-r from-amber-600 to-orange-500">
                        <CreditCard className="h-6 w-6 text-white" />
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                        Récapitulatif de votre réservation
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                      {[
                        { label: "Départ", value: formData.pickup || "—", icon: "📍" },
                        { label: "Destination", value: formData.destination || "—", icon: "🎯" },
                        { label: "Date", value: formData.date || "—", icon: "📅" },
                        { label: "Heure", value: formData.time || "—", icon: "🕒" },
                        { label: "Véhicule", value: selectedVehicle?.name, icon: selectedVehicle?.icon },
                        { label: "Passagers", value: `${formData.passengers} personne(s)`, icon: "👥" },
                      ].map((item, index) => (
                        <motion.div
                          key={item.label}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-5 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-2xl">{item.icon}</span>
                            <p className="text-gray-400 text-sm">{item.label}</p>
                          </div>
                          <p className="text-lg font-medium text-white">{item.value}</p>
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                      className="p-8 rounded-2xl bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-800/30 mb-10 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10" />
                      <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                        <div>
                          <p className="text-2xl font-semibold text-white mb-2">Prix total</p>
                          <p className="text-gray-300">Tout inclus • Service premium</p>
                        </div>
                        <div className="text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                          {estimatedPrice}
                        </div>
                      </div>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                        animate={{
                          x: ["-100%", "100%"],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "loop",
                        }}
                      />
                    </motion.div>

                    <div>
                      <Label className="text-lg font-medium text-white mb-6 block">Paiement à bord</Label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          className="h-16 rounded-xl border-2 border-gray-700 bg-gradient-to-br from-gray-800/50 to-gray-900/50 hover:border-blue-500 transition-all flex items-center justify-center gap-3 text-white"
                        >
                          <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400">
                            <CreditCard className="h-5 w-5" />
                          </div>
                          <span className="font-medium">Carte bancaire</span>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          className="h-16 rounded-xl border-2 border-gray-700 bg-gradient-to-br from-gray-800/50 to-gray-900/50 hover:border-emerald-500 transition-all flex items-center justify-center gap-3 text-white"
                        >
                          <div className="p-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-400">
                            <Euro className="h-5 w-5" />
                          </div>
                          <span className="font-medium">Espèces</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-12">
            {step > 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="order-2 sm:order-1"
              >
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleBack}
                  className="h-14 w-full sm:w-auto border-gray-700 bg-gray-800/50 text-gray-300 hover:bg-gray-700 hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5 mr-2" />
                  Retour
                </Button>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "order-1 sm:order-2",
                step === 1 && "w-full"
              )}
            >
              <Button
                size="lg"
                onClick={handleNext}
                className="h-14 w-full font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/25"
              >
                {step === 3 ? "Confirmer la réservation" : "Continuer"}
                {step < 3 && <ArrowRight className="h-5 w-5 ml-3" />}
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
};

export default ClientBooking;