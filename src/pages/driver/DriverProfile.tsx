import { motion } from "framer-motion";
import { User, Mail, Phone, Car, FileText, Shield, LogOut, ChevronRight, Edit, Star, Camera, Target, Award, TrendingUp, Calendar, CheckCircle, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DriverLayout } from "@/components/layout/DriverLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";

const profileMenuItems = [
  {
    icon: Car,
    label: "Mon véhicule",
    description: "Mercedes Classe E 2023 • AB-123-CD",
    color: "from-blue-500 to-cyan-400",
    path: "/chauffeur/profil/vehicule",
  },
  {
    icon: FileText,
    label: "Documents",
    description: "Carte VTC, Assurance, Permis",
    color: "from-emerald-500 to-green-400",
    path: "/chauffeur/profil/documents",
  },
  {
    icon: Shield,
    label: "Sécurité",
    description: "Mot de passe et authentification",
    color: "from-purple-500 to-pink-400",
    path: "/chauffeur/profil/securite",
  },
  {
    icon: CreditCard,
    label: "Paiements",
    description: "Compte bancaire et retraits",
    color: "from-amber-500 to-orange-400",
    path: "/chauffeur/profil/paiements",
  },
];

const achievementBadges = [
  { icon: Star, label: "Expert", description: "500+ courses", color: "bg-gradient-to-r from-amber-500 to-orange-400" },
  { icon: Target, label: "Précision", description: "99% d'acceptation", color: "bg-gradient-to-r from-emerald-500 to-green-400" },
  { icon: Award, label: "Élite", description: "Top 10% du mois", color: "bg-gradient-to-r from-blue-500 to-cyan-400" },
];

const DriverProfile = () => {
  return (
    <DriverLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Header avec avatar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-cyan-400/20 blur-3xl opacity-30 rounded-3xl" />
              <Card className="relative bg-white/90 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    {/* Avatar avec édition */}
                    <div className="relative group">
                      <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full blur opacity-20 group-hover:opacity-30 transition-opacity" />
                      <Avatar className="h-28 w-28 border-4 border-white shadow-xl relative">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-400 text-white text-2xl font-bold">
                          MA
                        </AvatarFallback>
                      </Avatar>
                      <Button
                        size="icon"
                        variant="secondary"
                        className="absolute bottom-0 right-0 h-9 w-9 rounded-full shadow-lg border-2 border-white bg-white hover:bg-gray-50"
                      >
                        <Camera className="h-4 w-4 text-gray-700" />
                      </Button>
                    </div>

                    {/* Informations profil */}
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <div>
                          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Mohamed Amrani</h2>
                          <p className="text-gray-600 mt-1">Chauffeur Premium depuis Mars 2023</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-gradient-to-r from-emerald-500 to-green-400 text-white border-0">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Vérifié
                          </Badge>
                          <Badge className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white border-0">
                            Premium
                          </Badge>
                        </div>
                      </div>

                      {/* Évaluation et stats */}
                      <div className="flex flex-wrap items-center gap-6">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className="h-5 w-5 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                          <span className="text-xl font-bold text-gray-900">4.9</span>
                          <span className="text-gray-500">(234 avis)</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1 text-gray-600">
                            <Target className="h-4 w-4" />
                            Niveau 5
                          </span>
                          <span className="flex items-center gap-1 text-gray-600">
                            <Calendar className="h-4 w-4" />
                            18 mois
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* Grid des statistiques */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
            {[
              { label: "Courses totales", value: "1,250", icon: Car, color: "from-blue-500 to-cyan-400" },
              { label: "Taux d'acceptation", value: "98%", icon: Target, color: "from-emerald-500 to-green-400" },
              { label: "Annulations", value: "2%", icon: TrendingUp, color: "from-amber-500 to-orange-400" },
              { label: "Gains totaux", value: "42.5k€", icon: CreditCard, color: "from-purple-500 to-pink-400" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${stat.color} opacity-20 blur rounded-xl transition-all duration-300`} />
                <Card className="relative bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                        <stat.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Performance détaillée */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-8"
          >
            <Card className="bg-white rounded-2xl border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl font-bold text-gray-900">
                  <TrendingUp className="h-6 w-6 text-blue-500" />
                  Performance détaillée
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { label: "Note moyenne", value: 4.9, target: 5, color: "bg-gradient-to-r from-amber-500 to-orange-400" },
                  { label: "Acceptation", value: 98, target: 100, color: "bg-gradient-to-r from-emerald-500 to-green-400" },
                  { label: "Ponctualité", value: 96, target: 100, color: "bg-gradient-to-r from-blue-500 to-cyan-400" },
                  { label: "Satisfaction", value: 97, target: 100, color: "bg-gradient-to-r from-purple-500 to-pink-400" },
                ].map((metric, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-900">{metric.label}</span>
                      <span className="font-bold text-gray-900">{metric.value}/{metric.target}</span>
                    </div>
                    <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${metric.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(metric.value / metric.target) * 100}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Informations personnelles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <Card className="bg-white rounded-2xl border border-gray-200 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">Informations personnelles</CardTitle>
                </div>
                <Button variant="outline" size="sm" className="border-gray-300 hover:border-gray-400 hover:bg-gray-50">
                  <Edit className="h-4 w-4 mr-2" />
                  Modifier
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { icon: User, label: "Nom complet", value: "Mohamed Amrani", color: "text-blue-500" },
                  { icon: Mail, label: "Email", value: "m.amrani@email.com", color: "text-emerald-500" },
                  { icon: Phone, label: "Téléphone", value: "+33 6 12 34 56 78", color: "text-purple-500" },
                  { icon: FileText, label: "N° Carte VTC", value: "VTC-2023-12345", color: "text-amber-500" },
                ].map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center justify-between py-3 group hover:bg-gray-50 rounded-lg px-3 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${info.color.replace('text', 'bg')}/10`}>
                          <info.icon className={`h-4 w-4 ${info.color}`} />
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">{info.label}</div>
                          <div className="font-medium text-gray-900">{info.value}</div>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    {index < 3 && <Separator />}
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Badges et réalisations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mb-8"
          >
            <Card className="bg-white rounded-2xl border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl font-bold text-gray-900">
                  <Award className="h-6 w-6 text-amber-500" />
                  Réalisations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {achievementBadges.map((badge, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className={`${badge.color} rounded-xl p-4 text-white shadow-lg`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-white/20">
                          <badge.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="font-bold">{badge.label}</div>
                          <div className="text-sm opacity-90">{badge.description}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Menu de navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <Card className="bg-white rounded-2xl border border-gray-200 shadow-sm">
              <CardContent className="p-2">
                {profileMenuItems.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    <Link
                      to={item.path}
                      className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} shadow-lg`}>
                          <item.icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{item.label}</div>
                          <div className="text-sm text-gray-600">{item.description}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" />
                      </div>
                    </Link>
                    {index < profileMenuItems.length - 1 && <Separator className="mx-4" />}
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Bouton de déconnexion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Button 
              variant="outline" 
              className="w-full gap-2 text-red-600 border-red-300 hover:bg-red-50 hover:text-red-700 hover:border-red-400 h-12 rounded-xl"
            >
              <LogOut className="h-4 w-4" />
              Déconnexion
            </Button>
          </motion.div>
        </div>
      </div>
    </DriverLayout>
  );
};

export default DriverProfile;