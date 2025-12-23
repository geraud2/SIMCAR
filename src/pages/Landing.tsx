import { motion } from "framer-motion";
import { Users, Car, Sparkles, Star, Zap, Clock, Globe, Shield, CreditCard, Navigation, BarChart, Settings, LogIn, Crown, Target, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Landing = () => {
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

  const apps = [
    {
      id: "client",
      title: "Espace Client",
      description: "Réservez vos trajets premium en quelques secondes",
      icon: Users,
      color: "from-blue-400 to-purple-500",
      hoverColor: "from-blue-500 to-purple-600",
      gradient: "bg-gradient-to-br from-blue-400 to-purple-500",
      lightGradient: "bg-gradient-to-br from-blue-100 to-purple-100",
      features: [
        { icon: Zap, text: "Réservation instantanée" },
        { icon: Navigation, text: "Suivi GPS temps réel" },
        { icon: CreditCard, text: "Paiement sécurisé" },
      ],
      path: "/Auth"
    },
    {
      id: "driver",
      title: "Espace Chauffeur",
      description: "Maximisez vos revenus avec notre plateforme premium",
      icon: Car,
      color: "from-amber-400 to-orange-500",
      hoverColor: "from-amber-500 to-orange-600",
      gradient: "bg-gradient-to-br from-amber-400 to-orange-500",
      lightGradient: "bg-gradient-to-br from-amber-100 to-orange-100",
      features: [
        { icon: Globe, text: "Courses disponibles" },
        { icon: BarChart, text: "Analytiques avancées" },
        { icon: Settings, text: "Gestion optimisée" },
      ],
      path: "/Auth"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white text-gray-900 overflow-hidden relative">
      {/* Effets de particules légers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(isMobile ? 8 : 15)].map((_, i) => (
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

      {/* Effet de souris subtil - Désactivé sur mobile */}
      {!isMobile && (
        <div 
          className="fixed pointer-events-none z-0 w-96 h-96 rounded-full"
          style={{
            background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.08), transparent 80%)`,
          }}
        />
      )}

      {/* Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="relative z-10 container mx-auto px-4 sm:px-6 py-4 sm:py-8"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
          <motion.div 
            whileHover={{ scale: isMobile ? 1 : 1.05 }}
            className="flex items-center gap-3 sm:gap-4 group cursor-pointer"
          >
            <div className="relative">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all">
                <Crown className="h-5 w-5 sm:h-8 sm:w-8 text-white" />
              </div>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-1.5 sm:-inset-2 rounded-2xl sm:rounded-3xl border-2 border-blue-300/30 border-t-transparent"
              />
            </div>
            <div className="text-center sm:text-left">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent leading-tight">
                SIMCAR <span className="text-gray-900">PREMIUM</span>
              </h1>
              <p className="text-gray-600 font-medium tracking-wider text-xs sm:text-sm">TRANSPORT D'EXCELLENCE</p>
            </div>
          </motion.div>

          <motion.div whileHover={{ scale: isMobile ? 1 : 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/Auth">
              <button className="px-4 sm:px-6 md:px-8 py-2 sm:py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg sm:rounded-xl font-bold tracking-wide shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all flex items-center gap-2 sm:gap-3 group text-sm sm:text-base">
                <LogIn className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>ACCÉDER</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block"
                >
                  →
                </motion.div>
              </button>
            </Link>
          </motion.div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <main className="relative z-10 container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-12 sm:mb-20"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full border border-blue-200 mb-6 sm:mb-8 backdrop-blur-sm"
          >
            <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500" />
            <span className="font-bold tracking-wider text-xs sm:text-sm bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              EXPÉRIENCE ULTRA PREMIUM
            </span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-6 sm:mb-8 tracking-tight">
            <span className="block bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 bg-clip-text text-transparent leading-tight">
              L'EXCELLENCE
            </span>
            <span className="block text-gray-900 mt-2 sm:mt-4">EN MOUVEMENT</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            Choisissez votre univers et accédez à une expérience de transport 
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent font-bold"> redéfinie</span>
          </p>
        </motion.div>

        {/* Applications Cards - Design Élégant Blanc */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {apps.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 100, rotateY: 90 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.3,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: isMobile ? 0 : -20,
                scale: isMobile ? 1 : 1.02,
                transition: { type: "spring", stiffness: 300 }
              }}
              className="relative group"
            >
              {/* Effet de brillance externe */}
              <div className={`absolute -inset-0.5 sm:-inset-1 bg-gradient-to-r ${app.color} rounded-2xl sm:rounded-3xl blur-lg sm:blur-xl opacity-20 group-hover:opacity-30 transition-opacity`} />
              
              {/* Carte principale */}
              <div className="relative bg-white rounded-2xl sm:rounded-3xl border border-gray-200 p-6 sm:p-8 overflow-hidden shadow-lg sm:shadow-xl hover:shadow-xl sm:hover:shadow-2xl transition-shadow">
                {/* Effet de scan subtil */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-100/20 to-transparent"
                  animate={{ y: ["-100%", "200%"] }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 1.5
                  }}
                />

                {/* Header de la carte */}
                <div className="relative z-10">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-6 sm:mb-8 gap-4">
                    <div className="flex-1">
                      <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl ${app.gradient} flex items-center justify-center shadow-lg mb-4 sm:mb-6 relative overflow-hidden group-hover:shadow-xl transition-all`}>
                        <app.icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                        {/* Effet de rotation subtil */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                          animate={{ x: ["-100%", "200%"] }}
                          transition={{ 
                            duration: 2, 
                            repeat: Infinity,
                            ease: "linear"
                          }}
                        />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold mb-2 text-gray-900">{app.title}</h3>
                      <p className="text-gray-600 text-base sm:text-lg">{app.description}</p>
                    </div>

                    {/* Badge animé */}
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 360]
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${app.gradient} flex items-center justify-center shadow-lg self-start sm:self-auto`}
                    >
                      <Target className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </motion.div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
                    {app.features.map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 + index * 0.2 }}
                        whileHover={{ x: isMobile ? 0 : 10 }}
                        className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg sm:rounded-xl border border-gray-100 group/feature hover:border-blue-200 transition-colors"
                      >
                        <div className={`p-2 sm:p-3 rounded-lg ${app.gradient} flex-shrink-0`}>
                          <feature.icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                        </div>
                        <span className="text-sm sm:text-lg font-medium text-gray-800 flex-1">{feature.text}</span>
                        <motion.div
                          className="ml-auto opacity-0 group-hover/feature:opacity-100 text-blue-500 hidden sm:block"
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          →
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bouton CTA */}
                  <Link to={app.path}>
                    <motion.button
                      whileHover={{ scale: isMobile ? 1 : 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-4 sm:py-5 ${app.gradient} text-white rounded-lg sm:rounded-xl font-bold text-base sm:text-lg tracking-wider shadow-lg hover:shadow-xl transition-all relative overflow-hidden group/btn`}
                    >
                      {/* Effet de brillance sur le bouton */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000" />
                      
                      <span className="relative flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base">
                        <span>ACCÉDER À L'ESPACE</span>
                        <motion.div
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="group-hover/btn:translate-x-2 transition-transform hidden sm:block"
                        >
                          →
                        </motion.div>
                      </span>
                    </motion.button>
                  </Link>
                </div>

                {/* Effets décoratifs */}
                <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32">
                  <motion.div
                    className={`w-full h-full ${app.gradient} rounded-full blur-2xl sm:blur-3xl opacity-10`}
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.1, 0.15, 0.1]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section Stats Élégante */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="max-w-4xl mx-auto mt-16 sm:mt-24 md:mt-32"
        >
          <div className="bg-gradient-to-r from-white to-gray-50 rounded-2xl sm:rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
              {[
                { value: "24/7", label: "Service", icon: Clock, color: "from-blue-400 to-blue-500" },
                { value: "4.9★", label: "Satisfaction", icon: Star, color: "from-amber-400 to-amber-500" },
                { value: "<5min", label: "Attente", icon: Zap, color: "from-green-400 to-green-500" },
                { value: "100%", label: "Sécurité", icon: Shield, color: "from-purple-400 to-purple-500" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 + 0.8 }}
                  whileHover={{ scale: isMobile ? 1 : 1.05 }}
                  className="text-center group"
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-white to-gray-50 flex items-center justify-center mx-auto mb-3 sm:mb-4 border border-gray-200 group-hover:border-blue-300 transition-colors shadow-lg">
                    <div className={`w-8 h-8 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                    </div>
                  </div>
                  <div className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium text-xs sm:text-sm md:text-base">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Call to Action final Spectaculaire */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, type: "spring" }}
          className="text-center mt-16 sm:mt-24 md:mt-32"
        >
          <div className="relative inline-block">
            {/* Effet de pulsation élégant */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-lg sm:blur-xl opacity-30"
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <Link to="/Auth">
              <motion.button
                whileHover={{ scale: isMobile ? 1 : 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-6 sm:px-10 md:px-12 py-4 sm:py-5 md:py-6 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 text-white rounded-xl sm:rounded-2xl font-bold text-lg sm:text-xl tracking-wider shadow-xl hover:shadow-2xl transition-all group"
              >
                <span className="flex items-center justify-center gap-3 sm:gap-4 text-sm sm:text-base md:text-xl">
                  <Rocket className="h-5 w-5 sm:h-6 sm:w-6 group-hover:rotate-12 transition-transform" />
                  <span>DÉMARRER L'EXPÉRIENCE</span>
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="hidden sm:block"
                  >
                    <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
                  </motion.div>
                </span>
              </motion.button>
            </Link>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="text-gray-600 mt-6 sm:mt-8 text-base sm:text-lg"
          >
            Rejoignez la révolution du transport d'exception
          </motion.p>
        </motion.div>
      </main>

      {/* Footer Élégant */}
      <motion.footer
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="relative z-10 border-t border-gray-200 bg-white/80 backdrop-blur-sm mt-16 sm:mt-24 md:mt-32"
      >
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
            {/* Logo */}
            <motion.div 
              whileHover={{ scale: isMobile ? 1 : 1.05 }}
              className="flex items-center gap-3 sm:gap-4"
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Crown className="h-5 w-5 sm:h-7 sm:w-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                  SIMCAR PREMIUM
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm">L'excellence en déplacement</p>
              </div>
            </motion.div>

            {/* Copyright avec effet */}
            <motion.div
              animate={{ 
                opacity: [0.8, 1, 0.8],
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-center md:text-right"
            >
              <p className="text-gray-700 font-medium text-sm sm:text-base">
                © 2024 SIMCAR PREMIUM
              </p>
              <p className="text-gray-500 text-xs sm:text-sm mt-1 sm:mt-2">
                Redéfinissant le transport d'exception
              </p>
            </motion.div>
          </div>

          {/* Ligne de séparation animée */}
          <motion.div
            className="w-full h-px bg-gradient-to-r from-transparent via-blue-300/50 to-transparent my-6 sm:my-8"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.6, duration: 1 }}
          />
          
          {/* Message final avec animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="text-center"
          >
            <p className="text-gray-600 text-xs sm:text-sm">
              Une expérience créée avec passion pour vos déplacements d'exception
              <span className="inline-block ml-2">
                <motion.span
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="inline-block"
                >
                  ✨
                </motion.span>
              </span>
            </p>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
};

export default Landing;