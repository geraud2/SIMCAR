import { motion } from "framer-motion";
import { MapPin, Clock, Star, Car, Shield, ArrowRight, Calendar, Navigation, Sparkles, Target, Rocket, Crown } from "lucide-react";
import { ClientLayout } from "@/components/layout/ClientLayout";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const ClientHome = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", checkMobile);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const recentRides = [
    { id: 1, time: "14:30", from: "Aéroport CDG", to: "Paris 8ème", price: "85€", rating: 5.0 },
    { id: 2, time: "09:15", from: "Gare de Lyon", to: "La Défense", price: "45€", rating: 4.9 },
  ];

  return (
    <ClientLayout>
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-white text-gray-900">
        {/* Effets de particules - Responsive */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          {[...Array(isMobile ? 6 : 12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-300/30 rounded-full"
              initial={{ 
                x: Math.random() * window.innerWidth, 
                y: Math.random() * window.innerHeight 
              }}
              animate={{
                y: [null, Math.random() * -100],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: Math.random() * 4 + 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>

        {/* Effet de souris - Désactivé sur mobile */}
        {!isMobile && (
          <div 
            className="fixed pointer-events-none z-0 w-96 h-96 rounded-full"
            style={{
              background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 131, 246, 0.89), transparent 80%)`,
            }}
          />
        )}

        {/* Contenu principal - AUCUN z-index élevé */}
        <div className="relative px-4 py-4 md:py-6 lg:py-8 max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-6 md:mb-8"
          >
            <motion.div
              whileHover={{ scale: isMobile ? 1 : 1.05 }}
              className="inline-block mb-3 md:mb-4"
            >
              <div className="relative">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-xl mx-auto">
                  <Crown className="h-6 w-6 md:h-8 md:w-8 text-white" />
                </div>
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-2 rounded-3xl border-2 border-blue-500/30 border-t-transparent"
                />
              </div>
            </motion.div>
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 md:mb-2 px-4">
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                SIMCAR PREMIUM
              </span>
            </h1>
            <p className="text-gray-600 font-medium text-sm md:text-base">Votre espace client</p>
          </motion.div>

          {/* CTA Principal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-6 md:mb-8"
          >
            <Link to="/client/reserver">
              <motion.button
                whileHover={{ scale: isMobile ? 1 : 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 md:py-5 px-4 md:px-6 rounded-xl md:rounded-2xl font-bold text-base md:text-lg tracking-wide shadow-lg md:shadow-xl hover:shadow-xl md:hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                
                <div className="relative flex items-center justify-between gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Rocket className="h-5 w-5 md:h-7 md:w-7" />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <div className="text-xs md:text-sm font-medium opacity-90">DÉMARRER UN TRAJET</div>
                    <div className="text-lg md:text-xl truncate">Réserver maintenant</div>
                  </div>
                  <ArrowRight className="h-5 w-5 md:h-6 md:w-6 flex-shrink-0 group-hover:translate-x-2 transition-transform" />
                </div>
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats Rapides */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8"
          >
            {[
              { icon: Car, value: "24/7", label: "Disponible", color: "from-blue-400 to-blue-600" },
              { icon: Star, value: "4.9★", label: "Note", color: "from-amber-400 to-amber-600" },
              { icon: Clock, value: "<5min", label: "Attente", color: "from-green-400 to-green-600" },
              { icon: Shield, value: "100%", label: "Sécurité", color: "from-purple-400 to-purple-600" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 + 0.2 }}
                whileHover={{ scale: isMobile ? 1 : 1.05, y: isMobile ? 0 : -5 }}
                className="bg-white rounded-lg md:rounded-xl p-3 md:p-4 shadow-md md:shadow-lg border border-gray-200 hover:border-blue-300 transition-all text-center group cursor-pointer hover:shadow-lg md:hover:shadow-xl"
              >
                <div className={`w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-2 md:mb-3 shadow-md md:shadow-lg group-hover:shadow-lg md:group-hover:shadow-xl transition-shadow`}>
                  <stat.icon className="h-4 w-4 md:h-6 md:w-6 text-white" />
                </div>
                <div className={`text-lg md:text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-0.5 md:mb-1`}>
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Options Rapides */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8"
          >
            <Link to="/client/reserver">
              <motion.div
                whileHover={{ y: isMobile ? 0 : -8, transition: { duration: 0.2 } }}
                className="relative bg-white rounded-xl md:rounded-2xl border border-gray-200 p-4 md:p-6 hover:shadow-lg md:hover:shadow-2xl transition-all duration-300 cursor-pointer group overflow-hidden"
              >
                <div className="absolute -right-8 -top-8 md:-right-12 md:-top-12 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-blue-500 to-purple-600 opacity-5 rounded-full group-hover:opacity-10 transition-opacity duration-500" />
                
                <div className="relative">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-lg md:rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-3 md:mb-4 shadow-md md:shadow-lg group-hover:scale-105 md:group-hover:scale-110 transition-transform duration-300">
                    <Calendar className="h-5 w-5 md:h-8 md:w-8 text-white" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">Nouvelle réservation</h3>
                  <p className="text-sm md:text-base text-gray-600 mb-3 md:mb-4">Planifiez votre prochain trajet premium</p>
                  <div className="flex items-center text-blue-600 font-medium text-sm md:text-base">
                    <span>Commencer</span>
                    <ArrowRight className="h-4 w-4 md:h-5 md:w-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.div>
            </Link>

            <Link to="/client/historique">
              <motion.div
                whileHover={{ y: isMobile ? 0 : -8, transition: { duration: 0.2 } }}
                className="relative bg-white rounded-xl md:rounded-2xl border border-gray-200 p-4 md:p-6 hover:shadow-lg md:hover:shadow-2xl transition-all duration-300 cursor-pointer group overflow-hidden"
              >
                <div className="absolute -right-8 -top-8 md:-right-12 md:-top-12 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-amber-500 to-orange-600 opacity-5 rounded-full group-hover:opacity-10 transition-opacity duration-500" />
                
                <div className="relative">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-lg md:rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-3 md:mb-4 shadow-md md:shadow-lg group-hover:scale-105 md:group-hover:scale-110 transition-transform duration-300">
                    <Navigation className="h-5 w-5 md:h-8 md:w-8 text-white" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">Historique des courses</h3>
                  <p className="text-sm md:text-base text-gray-600 mb-3 md:mb-4">Consultez vos trajets précédents</p>
                  <div className="flex items-center text-amber-600 font-medium text-sm md:text-base">
                    <span>Explorer</span>
                    <ArrowRight className="h-4 w-4 md:h-5 md:w-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Courses Récentes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl md:rounded-3xl shadow-lg md:shadow-2xl border border-gray-200 overflow-hidden mb-6 md:mb-8"
          >
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 md:p-6 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 md:gap-4">
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Target className="h-4 w-4 md:h-5 md:w-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900">Courses récentes</h2>
                    <p className="text-sm md:text-base text-gray-600">Vos derniers trajets premium</p>
                  </div>
                </div>
                <Link to="/client/historique" className="self-start sm:self-auto">
                  <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-3 md:px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all text-sm md:text-base">
                    <span>Tout voir</span>
                    <ArrowRight className="h-3 w-3 md:h-4 md:w-4" />
                  </button>
                </Link>
              </div>
            </div>
            
            <div className="divide-y divide-gray-100">
              {recentRides.map((ride, index) => (
                <motion.div
                  key={ride.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  whileHover={{ x: isMobile ? 0 : 10 }}
                  className="p-4 md:p-6 hover:bg-gray-50 transition-colors group/ride cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 md:gap-0">
                    <div className="space-y-2 md:space-y-3 flex-1 min-w-0">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0"></div>
                          <span className="font-bold text-gray-900 text-base md:text-lg truncate">{ride.from}</span>
                          <ArrowRight className="h-3 w-3 md:h-5 md:w-5 text-gray-400 mx-1 md:mx-2 flex-shrink-0" />
                          <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                          <span className="font-bold text-gray-900 text-base md:text-lg truncate">{ride.to}</span>
                        </div>
                        
                        <div className="flex items-center gap-4 md:gap-6 text-sm flex-wrap">
                          <div className="flex items-center gap-1 md:gap-2 text-gray-600">
                            <Clock className="h-3 w-3 md:h-4 md:w-4" />
                            <span>{ride.time}</span>
                          </div>
                          <div className="flex items-center gap-1 md:gap-2 text-amber-600">
                            <Star className="h-3 w-3 md:h-4 md:w-4 fill-current" />
                            <span className="font-bold">{ride.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-col items-start sm:items-end gap-2 md:gap-3">
                      <div className="text-2xl md:text-3xl font-bold text-gray-900">{ride.price}</div>
                      <div className="inline-flex items-center gap-1 px-2 md:px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs md:text-sm font-medium">
                        <Sparkles className="h-2 w-2 md:h-3 md:w-3" />
                        Complétée
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="bg-gradient-to-r from-blue-50/50 to-purple-50/50 p-4 md:p-6 border-t border-gray-200">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                <div className="text-center p-3 md:p-4 bg-white rounded-lg md:rounded-xl border border-gray-200 shadow-sm">
                  <div className="text-xs md:text-sm text-gray-600 mb-1">Total dépensé</div>
                  <div className="text-xl md:text-2xl font-bold text-gray-900">130€</div>
                </div>
                <div className="text-center p-3 md:p-4 bg-white rounded-lg md:rounded-xl border border-gray-200 shadow-sm">
                  <div className="text-xs md:text-sm text-gray-600 mb-1">Courses</div>
                  <div className="text-xl md:text-2xl font-bold text-gray-900">12</div>
                </div>
                <div className="text-center p-3 md:p-4 bg-white rounded-lg md:rounded-xl border border-gray-200 shadow-sm">
                  <div className="text-xs md:text-sm text-gray-600 mb-1">Moyenne</div>
                  <div className="text-xl md:text-2xl font-bold text-gray-900 flex items-center justify-center gap-1">
                    <Star className="h-4 w-4 md:h-6 md:w-6 fill-amber-400 text-amber-400" />
                    4.8
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Message de statut */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center p-4 md:p-6 bg-white rounded-xl md:rounded-2xl border border-blue-200 shadow-md md:shadow-lg"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full"
                />
                <span className="font-bold text-gray-900 text-sm md:text-base">Système opérationnel</span>
              </div>
              <div className="hidden sm:block w-px h-4 md:h-6 bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 md:h-5 md:w-5 text-blue-600" />
                <span className="font-bold text-gray-900 text-sm md:text-base">Sécurité maximale</span>
              </div>
              <div className="hidden sm:block w-px h-4 md:h-6 bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 md:h-5 md:w-5 text-blue-600" />
                <span className="font-bold text-gray-900 text-sm md:text-base">Support 24h/24</span>
              </div>
            </div>
            
            <p className="text-gray-600 mt-3 md:mt-4 text-sm md:text-base">
              Prêt pour votre prochain trajet d'exception ?
            </p>
          </motion.div>
        </div>

        {/* Éléments flottants - Cachés sur mobile */}
        {!isMobile && (
          <>
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="fixed top-1/3 left-4 w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 opacity-20 pointer-events-none"
            />
            <motion.div
              animate={{ 
                y: [0, 20, 0],
                rotate: [0, -5, 5, 0]
              }}
              transition={{ 
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              className="fixed bottom-1/3 right-4 w-4 h-4 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 opacity-20 pointer-events-none"
            />
          </>
        )}
      </div>
    </ClientLayout>
  );
};

export default ClientHome;