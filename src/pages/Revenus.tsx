import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import {
  DollarSign,
  TrendingUp,
  CreditCard,
  Banknote,
  Smartphone,
  Download,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const revenueData = [
  { date: "01/01", revenus: 4200 },
  { date: "02/01", revenus: 3800 },
  { date: "03/01", revenus: 5100 },
  { date: "04/01", revenus: 4600 },
  { date: "05/01", revenus: 6200 },
  { date: "06/01", revenus: 5800 },
  { date: "07/01", revenus: 7200 },
  { date: "08/01", revenus: 6400 },
  { date: "09/01", revenus: 7800 },
  { date: "10/01", revenus: 8200 },
  { date: "11/01", revenus: 7600 },
  { date: "12/01", revenus: 8800 },
  { date: "13/01", revenus: 9200 },
  { date: "14/01", revenus: 8600 },
  { date: "15/01", revenus: 9800 },
  { date: "16/01", revenus: 10200 },
];

const paymentMethodsData = [
  { name: "Carte bancaire", value: 58, color: "hsl(38, 92%, 50%)" },
  { name: "Espèces", value: 25, color: "hsl(142, 71%, 45%)" },
  { name: "Mobile Money", value: 17, color: "hsl(199, 89%, 48%)" },
];

const topDrivers = [
  { name: "Jean Martin", revenue: "4,280€", rides: 156, trend: "+12%" },
  { name: "Sophie Leclerc", revenue: "3,920€", rides: 142, trend: "+8%" },
  { name: "Marc Durand", revenue: "3,540€", rides: 128, trend: "+5%" },
  { name: "Claire Fontaine", revenue: "3,180€", rides: 115, trend: "+15%" },
  { name: "Antoine Rousseau", revenue: "2,840€", rides: 98, trend: "-3%" },
];

const Revenus = () => {
  const totalRevenue = 112480;
  const previousPeriod = 98650;
  const percentageChange = ((totalRevenue - previousPeriod) / previousPeriod) * 100;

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
            <h1 className="text-3xl font-bold text-foreground">Revenus</h1>
            <p className="text-muted-foreground mt-1">
              Analyse financière et paiements
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Ce mois
            </Button>
            <Button variant="gold">
              <Download className="w-4 h-4 mr-2" />
              Exporter
            </Button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="stat-card"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenus totaux</p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  {totalRevenue.toLocaleString()}€
                </p>
                <div className="flex items-center gap-1 mt-2 text-sm text-success">
                  <ArrowUpRight className="w-4 h-4" />
                  <span>+{percentageChange.toFixed(1)}% vs mois dernier</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="stat-card"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Par carte</p>
                <p className="text-3xl font-bold text-foreground mt-1">65,238€</p>
                <p className="text-sm text-muted-foreground mt-2">58% des paiements</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-primary" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="stat-card"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">En espèces</p>
                <p className="text-3xl font-bold text-foreground mt-1">28,120€</p>
                <p className="text-sm text-muted-foreground mt-2">25% des paiements</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                <Banknote className="w-6 h-6 text-success" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="stat-card"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Mobile Money</p>
                <p className="text-3xl font-bold text-foreground mt-1">19,122€</p>
                <p className="text-sm text-muted-foreground mt-2">17% des paiements</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-info/10 flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-info" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Évolution des revenus</h3>
                <p className="text-sm text-muted-foreground">16 derniers jours</p>
              </div>
              <div className="flex items-center gap-2 text-success">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-medium">+14.2%</span>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenus" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
                  <XAxis
                    dataKey="date"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 11 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 11 }}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(220, 18%, 12%)",
                      border: "1px solid hsl(220, 15%, 20%)",
                      borderRadius: "8px",
                      color: "hsl(40, 15%, 95%)",
                    }}
                    formatter={(value: number) => [`${value.toLocaleString()} €`, "Revenus"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenus"
                    stroke="hsl(38, 92%, 50%)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRevenus)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Payment Methods */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground">Modes de paiement</h3>
              <p className="text-sm text-muted-foreground">Répartition ce mois</p>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentMethodsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {paymentMethodsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(220, 18%, 12%)",
                      border: "1px solid hsl(220, 15%, 20%)",
                      borderRadius: "8px",
                      color: "hsl(40, 15%, 95%)",
                    }}
                    formatter={(value: number) => [`${value}%`, ""]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {paymentMethodsData.map((method) => (
                <div key={method.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: method.color }}
                    />
                    <span className="text-foreground">{method.name}</span>
                  </div>
                  <span className="text-muted-foreground">{method.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Top Drivers by Revenue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Revenus par chauffeur</h3>
              <p className="text-sm text-muted-foreground">Top 5 ce mois</p>
            </div>
            <Button variant="outline" size="sm">
              Voir tout
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Chauffeur
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                    Courses
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                    Revenus
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                    Tendance
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {topDrivers.map((driver, index) => (
                  <tr key={driver.name} className="table-row-hover">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                          <span className="text-sm font-semibold text-foreground">
                            {driver.name.split(" ").map((n) => n[0]).join("")}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{driver.name}</p>
                          <p className="text-xs text-muted-foreground">#{index + 1}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-foreground">{driver.rides}</span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="font-semibold text-primary">{driver.revenue}</span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1 ${
                          driver.trend.startsWith("+") ? "text-success" : "text-destructive"
                        }`}
                      >
                        {driver.trend.startsWith("+") ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4" />
                        )}
                        {driver.trend}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Revenus;
