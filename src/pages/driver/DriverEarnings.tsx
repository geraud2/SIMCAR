import { motion } from "framer-motion";
import { TrendingUp, Calendar, Download, Euro, Car, Clock, ArrowUpRight, ArrowDownRight, Star, DollarSign, PieChart, BarChart, Wallet, Target, CreditCard, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DriverLayout } from "@/components/layout/DriverLayout";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell } from "recharts";
import { useState } from "react";

const weeklyData = [
  { day: "Lun", gains: 145, courses: 8 },
  { day: "Mar", gains: 180, courses: 10 },
  { day: "Mer", gains: 165, courses: 9 },
  { day: "Jeu", gains: 210, courses: 12 },
  { day: "Ven", gains: 245, courses: 14 },
  { day: "Sam", gains: 280, courses: 16 },
  { day: "Dim", gains: 185, courses: 11 },
];

const pieData = [
  { name: "Berline", value: 65, color: "#3B82F6" },
  { name: "SUV", value: 20, color: "#8B5CF6" },
  { name: "Van", value: 15, color: "#F59E0B" },
];

const stats = [
  {
    label: "Gains totaux",
    value: "1 410€",
    change: "+12%",
    trend: "up",
    icon: DollarSign,
    color: "from-blue-500 to-cyan-400"
  },
  {
    label: "Courses effectuées",
    value: "42",
    change: "+8%",
    trend: "up",
    icon: Car,
    color: "from-emerald-500 to-green-400"
  },
  {
    label: "Heures actives",
    value: "38h",
    change: "-5%",
    trend: "down",
    icon: Clock,
    color: "from-purple-500 to-pink-400"
  },
  {
    label: "Gain moyen",
    value: "33.50€",
    change: "+4%",
    trend: "up",
    icon: TrendingUp,
    color: "from-amber-500 to-orange-400"
  },
];

const recentTransactions = [
  { 
    id: 1, 
    type: "course", 
    description: "Course #1234 - Aéroport CDG", 
    amount: "+45€", 
    date: "Aujourd'hui, 14:30",
    client: "Marie Laurent",
    rating: 5
  },
  { 
    id: 2, 
    type: "course", 
    description: "Course #1233 - Gare de Lyon", 
    amount: "+32€", 
    date: "Aujourd'hui, 12:15",
    client: "Pierre Martin",
    rating: 4
  },
  { 
    id: 3, 
    type: "bonus", 
    description: "Bonus fidélité weekend", 
    amount: "+25€", 
    date: "Hier",
    client: "Système",
    rating: null
  },
  { 
    id: 4, 
    type: "course", 
    description: "Course #1232 - Paris 8ème", 
    amount: "+85€", 
    date: "Hier, 18:45",
    client: "Sophie Dubois",
    rating: 5
  },
  { 
    id: 5, 
    type: "retrait", 
    description: "Virement bancaire mensuel", 
    amount: "-850€", 
    date: "20 Déc 2024",
    client: "Compte bancaire",
    rating: null
  },
];

const performanceMetrics = [
  { label: "Taux d'acceptation", value: "94%", color: "text-emerald-600" },
  { label: "Note moyenne", value: "4.9", color: "text-amber-600" },
  { label: "Annulations", value: "2%", color: "text-red-600" },
  { label: "Ponctualité", value: "98%", color: "text-blue-600" },
];

const DriverEarnings = () => {
  const [timeRange, setTimeRange] = useState("week");
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const availableBalance = 1410;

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
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                  Mes <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">gains</span>
                </h1>
                <p className="text-lg text-gray-600 mt-2">Analysez vos revenus en temps réel</p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400">
                    <Wallet className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Solde disponible</div>
                    <div className="text-2xl font-bold text-gray-900">{availableBalance}€</div>
                  </div>
                </div>
                <Button 
                  className="bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-600 hover:to-green-500 text-white shadow-lg"
                  onClick={() => setShowWithdrawModal(true)}
                >
                  <Euro className="h-4 w-4 mr-2" />
                  Retirer
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Statistiques principales */}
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
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                        <stat.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className={`flex items-center gap-1 text-sm font-medium ${
                        stat.trend === "up" ? "text-emerald-600" : "text-red-600"
                      }`}>
                        {stat.trend === "up" ? 
                          <ArrowUpRight className="h-4 w-4" /> : 
                          <ArrowDownRight className="h-4 w-4" />
                        }
                        {stat.change}
                      </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Graphiques et métriques */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Graphique des gains */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <Card className="bg-white rounded-2xl border border-gray-200 shadow-sm">
                <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <CardTitle className="text-xl font-bold text-gray-900">Évolution des gains</CardTitle>
                  <Select value={timeRange} onValueChange={setTimeRange}>
                    <SelectTrigger className="w-40 bg-gray-50 border-gray-200">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <SelectValue />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="week">Cette semaine</SelectItem>
                      <SelectItem value="month">Ce mois</SelectItem>
                      <SelectItem value="quarter">Ce trimestre</SelectItem>
                      <SelectItem value="year">Cette année</SelectItem>
                    </SelectContent>
                  </Select>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={weeklyData}>
                        <defs>
                          <linearGradient id="colorGains" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="colorCourses" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis 
                          dataKey="day" 
                          stroke="#6B7280" 
                          fontSize={12}
                          tickLine={false}
                        />
                        <YAxis 
                          stroke="#6B7280" 
                          fontSize={12}
                          tickFormatter={(v) => `${v}€`}
                          tickLine={false}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "white",
                            border: "1px solid #E5E7EB",
                            borderRadius: "8px",
                            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                          }}
                          formatter={(value: number, name: string) => {
                            if (name === "gains") return [`${value}€`, "Gains"];
                            if (name === "courses") return [`${value}`, "Courses"];
                            return [value, name];
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="gains"
                          stroke="#3B82F6"
                          fillOpacity={1}
                          fill="url(#colorGains)"
                          strokeWidth={2}
                          name="Gains"
                        />
                        <Area
                          type="monotone"
                          dataKey="courses"
                          stroke="#10B981"
                          fillOpacity={1}
                          fill="url(#colorCourses)"
                          strokeWidth={2}
                          name="Courses"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Répartition des gains et métriques */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Répartition par type de véhicule */}
              <Card className="bg-white rounded-2xl border border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <PieChart className="h-5 w-5 text-blue-500" />
                    Répartition
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${value}%`, "Pourcentage"]} />
                      </RechartsPieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-4 mt-4">
                    {pieData.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm text-gray-600">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Métriques de performance */}
              <Card className="bg-white rounded-2xl border border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Target className="h-5 w-5 text-emerald-500" />
                    Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {performanceMetrics.map((metric, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{metric.label}</span>
                        <span className={`font-bold ${metric.color}`}>{metric.value}</span>
                      </div>
                    ))}
                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Gain par heure</span>
                        <span className="font-bold text-gray-900">37.10€</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Transactions récentes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-white rounded-2xl border border-gray-200 shadow-sm">
              <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <CardTitle className="text-xl font-bold text-gray-900">Transactions récentes</CardTitle>
                <Button variant="outline" className="border-gray-300 hover:bg-gray-50">
                  <Download className="h-4 w-4 mr-2" />
                  Exporter
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentTransactions.map((tx) => (
                  <motion.div
                    key={tx.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl ${
                        tx.type === "course" ? "bg-gradient-to-br from-emerald-500 to-green-400" :
                        tx.type === "bonus" ? "bg-gradient-to-br from-amber-500 to-orange-400" :
                        "bg-gradient-to-br from-red-500 to-orange-400"
                      } shadow-lg`}>
                        {tx.type === "course" ? <Car className="h-5 w-5 text-white" /> :
                         tx.type === "bonus" ? <Zap className="h-5 w-5 text-white" /> :
                         <CreditCard className="h-5 w-5 text-white" />}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{tx.description}</div>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <span>{tx.client}</span>
                          {tx.rating && (
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                              <span>{tx.rating}</span>
                            </div>
                          )}
                          <span>{tx.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xl font-bold ${
                        tx.amount.startsWith("+") ? "text-emerald-600" : "text-red-600"
                      }`}>
                        {tx.amount}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {tx.type === "course" ? "Course" : 
                         tx.type === "bonus" ? "Bonus" : "Retrait"}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Section retrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <div className="bg-gradient-to-r from-blue-900 to-gray-800 rounded-2xl p-8 text-white overflow-hidden relative shadow-xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-gradient-to-r from-emerald-500 to-green-400">
                        <Shield className="h-6 w-6 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold">Retraits sécurisés</h2>
                    </div>
                    <p className="text-gray-300 max-w-xl">
                      Transférez vos gains directement sur votre compte bancaire. 
                      Les virements sont traités sous 24 à 48 heures.
                    </p>
                    <div className="mt-4 flex items-center gap-4">
                      <div className="p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                        <div className="text-sm text-gray-300">Solde disponible</div>
                        <div className="text-2xl font-bold">{availableBalance}€</div>
                      </div>
                      <div className="p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                        <div className="text-sm text-gray-300">Prochain paiement</div>
                        <div className="text-2xl font-bold">28 Déc</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 min-w-[200px]">
                    <Button 
                      className="bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-600 hover:to-green-500 text-white shadow-lg"
                      onClick={() => setShowWithdrawModal(true)}
                    >
                      <Euro className="h-4 w-4 mr-2" />
                      Demander un virement
                    </Button>
                    <Button 
                      variant="outline" 
                      className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                    >
                      Historique des retraits
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modal de retrait */}
      {showWithdrawModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-gradient-to-r from-emerald-500 to-green-400">
                <Euro className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Demande de virement</h3>
            </div>
            
            <div className="mb-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Montant à retirer
                </label>
                <div className="relative">
                  <Euro className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="0,00"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    max={availableBalance}
                    min="10"
                  />
                  <button
                    onClick={() => setWithdrawAmount(availableBalance.toString())}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    MAX
                  </button>
                </div>
                <div className="mt-2 text-sm text-gray-500">
                  Solde disponible : {availableBalance}€
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Frais de traitement :</span>
                  <span className="font-medium text-gray-900">0,00€</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Montant net :</span>
                  <span className="text-lg font-bold text-emerald-600">
                    {withdrawAmount ? `${parseFloat(withdrawAmount)}€` : "0,00€"}
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-500 mt-4">
                Le virement sera effectué sous 24 à 48 heures sur votre compte bancaire enregistré.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setShowWithdrawModal(false);
                  setWithdrawAmount("");
                }}
              >
                Annuler
              </Button>
              <Button
                className="flex-1 bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-600 hover:to-green-500 text-white"
                onClick={() => {
                  // Logique de retrait
                  console.log("Retrait demandé:", withdrawAmount);
                  setShowWithdrawModal(false);
                  setWithdrawAmount("");
                }}
                disabled={!withdrawAmount || parseFloat(withdrawAmount) < 10}
              >
                Confirmer
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </DriverLayout>
  );
};

export default DriverEarnings;