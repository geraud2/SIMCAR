import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Car, User, Shield, Mail, Lock, UserPlus, Phone, ArrowLeft, Sparkles, Crown, Target, Rocket } from "lucide-react";

const Auth = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [userType, setUserType] = useState<"client" | "driver">("client");
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register form state
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPhone, setRegisterPhone] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      // Simulation connexion
      const mockUser = {
        id: "1",
        email: loginEmail,
        name: "Utilisateur Test",
        type: userType,
      };
      
      localStorage.setItem("user", JSON.stringify(mockUser));
      
      // ✅ CORRECTION : Redirection cohérente
      if (userType === "driver") {
        navigate("/chauffeur"); // Page d'accueil chauffeur
      } else {
        navigate("/client"); // Page d'accueil client
      }
      
      setIsLoading(false);
    }, 1000);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (registerPassword !== registerConfirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }

    if (registerPassword.length < 6) {
      alert("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const mockUser = {
        id: Date.now().toString(),
        email: registerEmail,
        name: registerName,
        phone: registerPhone,
        type: userType,
      };
      
      localStorage.setItem("user", JSON.stringify(mockUser));
      
      // ✅ CORRECTION : Même redirection que login
      if (userType === "driver") {
        navigate("/chauffeur"); // Page d'accueil chauffeur
      } else {
        navigate("/client"); // Page d'accueil client
      }
      
      setIsLoading(false);
    }, 1000);
  };

  const userTypeOptions = [
    { value: "client", label: "Client", icon: User, color: "from-blue-400 to-blue-600" },
    { value: "driver", label: "Chauffeur", icon: Car, color: "from-amber-400 to-orange-500" },
  ];

  // Comptes de test
  const testAccounts = {
    client: { email: "client@test.com", password: "123" },
    driver: { email: "driver@test.com", password: "123" }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Effets de particules */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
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

      <div className="w-full max-w-xl z-10">
        {/* En-tête animée */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-block mb-4"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-xl mx-auto">
              <Crown className="h-10 w-10 text-white" />
            </div>
          </motion.div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2">
            SIMCAR PREMIUM
          </h1>
          <p className="text-gray-600 font-medium">Accédez à votre espace</p>
        </motion.div>

        {/* Sélecteur de type d'utilisateur */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex gap-4 mb-8"
        >
          {userTypeOptions.map((option) => (
            <motion.button
              key={option.value}
              onClick={() => setUserType(option.value as typeof userType)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex-1 p-6 rounded-2xl border-2 transition-all relative overflow-hidden ${
                userType === option.value
                  ? "border-blue-500 shadow-xl"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              {userType === option.value && (
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${option.color} opacity-10`}
                  layoutId="userTypeBg"
                />
              )}
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${option.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <option.icon className="h-8 w-8 text-white" />
                </div>
                <div className={`text-lg font-bold ${
                  userType === option.value ? "text-blue-600" : "text-gray-700"
                }`}>
                  {option.label}
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Tabs Connexion/Inscription */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden"
        >
          {/* Header Tabs */}
          <div className="grid grid-cols-2">
            <button
              onClick={() => setActiveTab("login")}
              className={`p-6 text-lg font-bold transition-all relative ${
                activeTab === "login"
                  ? "text-blue-600 border-b-2 border-blue-500"
                  : "text-gray-500 hover:text-blue-500"
              }`}
            >
              <div className="flex items-center justify-center gap-3">
                <Lock className="h-5 w-5" />
                Connexion
              </div>
              {activeTab === "login" && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500"
                  layoutId="activeTab"
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab("register")}
              className={`p-6 text-lg font-bold transition-all relative ${
                activeTab === "register"
                  ? "text-blue-600 border-b-2 border-blue-500"
                  : "text-gray-500 hover:text-blue-500"
              }`}
            >
              <div className="flex items-center justify-center gap-3">
                <UserPlus className="h-5 w-5" />
                Inscription
              </div>
              {activeTab === "register" && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500"
                  layoutId="activeTab"
                />
              )}
            </button>
          </div>

          {/* Contenu des tabs */}
          <div className="p-8">
            {/* Formulaire Login */}
            {activeTab === "login" && (
              <motion.form
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleLogin}
                className="space-y-6"
              >
                {/* Champs */}
                <div className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      placeholder="Email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="password"
                      placeholder="Mot de passe"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                    />
                  </div>
                </div>

                {/* Bouton avec effet */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold text-lg tracking-wide shadow-lg hover:shadow-xl transition-all relative overflow-hidden group`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  <span className="relative flex items-center justify-center gap-3">
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Connexion en cours...
                      </>
                    ) : (
                      <>
                        <span>SE CONNECTER</span>
                        <Rocket className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                      </>
                    )}
                  </span>
                </motion.button>

                {/* Compte de test */}
                <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                  <p className="text-sm font-medium text-blue-700 mb-2 flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Compte de test {userType === "client" ? "Client" : "Chauffeur"}
                  </p>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-600">
                      Email: <span className="font-mono font-bold">{testAccounts[userType].email}</span>
                    </p>
                    <p className="text-xs text-gray-600">
                      Mot de passe: <span className="font-mono font-bold">{testAccounts[userType].password}</span>
                    </p>
                  </div>
                </div>
              </motion.form>
            )}

            {/* Formulaire Register */}
            {activeTab === "register" && (
              <motion.form
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleRegister}
                className="space-y-6"
              >
                {/* Champs */}
                <div className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Nom complet"
                      value={registerName}
                      onChange={(e) => setRegisterName(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      placeholder="Email"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                    />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="tel"
                      placeholder="Téléphone"
                      value={registerPhone}
                      onChange={(e) => setRegisterPhone(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="password"
                      placeholder="Mot de passe"
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                      minLength={6}
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="password"
                      placeholder="Confirmer le mot de passe"
                      value={registerConfirmPassword}
                      onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                    />
                  </div>
                </div>

                {/* Conditions */}
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                  <div className="w-5 h-5 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  </div>
                  <p className="text-xs text-gray-600">
                    En vous inscrivant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
                  </p>
                </div>

                {/* Bouton avec effet */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold text-lg tracking-wide shadow-lg hover:shadow-xl transition-all relative overflow-hidden group`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  <span className="relative flex items-center justify-center gap-3">
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Inscription en cours...
                      </>
                    ) : (
                      <>
                        <span>CRÉER MON COMPTE</span>
                        <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                      </>
                    )}
                  </span>
                </motion.button>
              </motion.form>
            )}
          </div>
        </motion.div>

        {/* Bouton retour */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors mx-auto mt-8 group"
        >
          <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          <span>Retour à l'accueil</span>
        </motion.button>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-500">
            SIMCAR Premium • Transport d'exception © 2024
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Connectez-vous à l'expérience ultime
          </p>
        </motion.div>
      </div>

      {/* Effets flottants */}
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
        className="fixed top-1/4 left-10 w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 opacity-20"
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
        className="fixed bottom-1/4 right-10 w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 opacity-20"
      />
    </div>
  );
};

export default Auth;