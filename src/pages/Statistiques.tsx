import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  CheckCircle,
  XCircle,
  Users,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";

const weeklyData = [
  { day: "Lun", courses: 145, objectif: 150 },
  { day: "Mar", courses: 138, objectif: 150 },
  { day: "Mer", courses: 162, objectif: 150 },
  { day: "Jeu", courses: 155, objectif: 150 },
  { day: "Ven", courses: 189, objectif: 180 },
  { day: "Sam", courses: 210, objectif: 200 },
  { day: "Dim", courses: 165, objectif: 160 },
];

const hourlyData = [
  { hour: "6h", courses: 12 },
  { hour: "7h", courses: 28 },
  { hour: "8h", courses: 45 },
  { hour: "9h", courses: 52 },
  { hour: "10h", courses: 38 },
  { hour: "11h", courses: 42 },
  { hour: "12h", courses: 58 },
  { hour: "13h", courses: 48 },
  { hour: "14h", courses: 35 },
  { hour: "15h", courses: 42 },
  { hour: "16h", courses: 55 },
  { hour: "17h", courses: 68 },
  { hour: "18h", courses: 72 },
  { hour: "19h", courses: 65 },
  { hour: "20h", courses: 48 },
  { hour: "21h", courses: 35 },
  { hour: "22h", courses: 22 },
  { hour: "23h", courses: 15 },
];

const kpis = [
  {
    label: "Taux d'acceptation",
    value: "94.2%",
    change: "+2.1%",
    trend: "up",
    icon: CheckCircle,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "Taux d'annulation",
    value: "3.8%",
    change: "-0.5%",
    trend: "down",
    icon: XCircle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
  },
  {
    label: "Panier moyen",
    value: "32.50€",
    change: "+4.2€",
    trend: "up",
    icon: Target,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Temps d'attente moyen",
    value: "4.2 min",
    change: "-0.8 min",
    trend: "down",
    icon: Clock,
    color: "text-info",
    bgColor: "bg-info/10",
  },
  {
    label: "Nouveaux clients",
    value: "124",
    change: "+18%",
    trend: "up",
    icon: Users,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "Note moyenne",
    value: "4.8/5",
    change: "+0.1",
    trend: "up",
    icon: TrendingUp,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
];

const Statistiques = () => {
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
            <h1 className="text-3xl font-bold text-foreground">Statistiques</h1>
            <p className="text-muted-foreground mt-1">
              Indicateurs clés de performance
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Cette semaine
            </Button>
          </div>
        </motion.div>

        {/* KPIs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {kpis.map((kpi, index) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="glass-card p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-lg ${kpi.bgColor} flex items-center justify-center`}>
                  <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{kpi.label}</p>
              <p className="text-2xl font-bold text-foreground mt-1">{kpi.value}</p>
              <div className="flex items-center gap-1 mt-2 text-sm">
                {kpi.trend === "up" ? (
                  <TrendingUp className="w-4 h-4 text-success" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-success" />
                )}
                <span className="text-success">{kpi.change}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground">Performance hebdomadaire</h3>
              <p className="text-sm text-muted-foreground">Courses vs Objectifs</p>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(220, 18%, 12%)",
                      border: "1px solid hsl(220, 15%, 20%)",
                      borderRadius: "8px",
                      color: "hsl(40, 15%, 95%)",
                    }}
                  />
                  <Legend />
                  <Bar
                    dataKey="courses"
                    name="Courses"
                    fill="hsl(38, 92%, 50%)"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="objectif"
                    name="Objectif"
                    fill="hsl(220, 15%, 30%)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Hourly Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground">Heures de pointe</h3>
              <p className="text-sm text-muted-foreground">Distribution horaire des courses</p>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
                  <XAxis
                    dataKey="hour"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 11 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(220, 18%, 12%)",
                      border: "1px solid hsl(220, 15%, 20%)",
                      borderRadius: "8px",
                      color: "hsl(40, 15%, 95%)",
                    }}
                    formatter={(value: number) => [`${value} courses`, "Courses"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="courses"
                    stroke="hsl(38, 92%, 50%)"
                    strokeWidth={3}
                    dot={{ fill: "hsl(38, 92%, 50%)", strokeWidth: 0, r: 4 }}
                    activeDot={{ r: 6, fill: "hsl(38, 92%, 50%)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">Résumé du jour</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Courses terminées</span>
                <span className="font-semibold text-foreground">156</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Courses annulées</span>
                <span className="font-semibold text-destructive">6</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Distance totale</span>
                <span className="font-semibold text-foreground">1,248 km</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Durée totale</span>
                <span className="font-semibold text-foreground">86h 42min</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">Top zones</h3>
            <div className="space-y-3">
              {[
                { zone: "Paris Centre", count: 45 },
                { zone: "La Défense", count: 32 },
                { zone: "Aéroport CDG", count: 28 },
                { zone: "Paris 8ème", count: 24 },
                { zone: "Neuilly", count: 18 },
              ].map((item, index) => (
                <div key={item.zone} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-medium">
                      {index + 1}
                    </span>
                    <span className="text-foreground">{item.zone}</span>
                  </div>
                  <span className="text-muted-foreground">{item.count} courses</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">Comparaison</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Cette semaine</span>
                  <span className="font-semibold text-foreground">1,164 courses</span>
                </div>
                <div className="w-full h-2 rounded-full bg-secondary">
                  <div className="w-[85%] h-full rounded-full bg-primary" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Semaine dernière</span>
                  <span className="font-semibold text-foreground">1,024 courses</span>
                </div>
                <div className="w-full h-2 rounded-full bg-secondary">
                  <div className="w-[75%] h-full rounded-full bg-muted-foreground" />
                </div>
              </div>
              <div className="pt-2 border-t border-border">
                <div className="flex items-center gap-2 text-success">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-medium">+13.7% de progression</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Statistiques;
