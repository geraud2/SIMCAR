import { motion } from "framer-motion";
import { TrendingUp, Calendar, Download, Euro, Car, Clock, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DriverLayout } from "@/components/layout/DriverLayout";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const weeklyData = [
  { day: "Lun", gains: 145 },
  { day: "Mar", gains: 180 },
  { day: "Mer", gains: 165 },
  { day: "Jeu", gains: 210 },
  { day: "Ven", gains: 245 },
  { day: "Sam", gains: 280 },
  { day: "Dim", gains: 185 },
];

const stats = [
  {
    label: "Gains de la semaine",
    value: "1 410€",
    change: "+12%",
    trend: "up",
    icon: Euro,
  },
  {
    label: "Courses effectuées",
    value: "42",
    change: "+8%",
    trend: "up",
    icon: Car,
  },
  {
    label: "Heures en ligne",
    value: "38h",
    change: "-5%",
    trend: "down",
    icon: Clock,
  },
  {
    label: "Gain moyen/course",
    value: "33.50€",
    change: "+4%",
    trend: "up",
    icon: TrendingUp,
  },
];

const recentTransactions = [
  { id: 1, type: "course", description: "Course #1234", amount: "+45€", date: "Aujourd'hui, 14:30" },
  { id: 2, type: "course", description: "Course #1233", amount: "+32€", date: "Aujourd'hui, 12:15" },
  { id: 3, type: "bonus", description: "Bonus weekend", amount: "+25€", date: "Hier" },
  { id: 4, type: "course", description: "Course #1232", amount: "+85€", date: "Hier, 18:45" },
  { id: 5, type: "retrait", description: "Virement bancaire", amount: "-850€", date: "20 Déc 2024" },
];

const DriverEarnings = () => {
  return (
    <DriverLayout>
      <div className="space-y-6 pb-20 lg:pb-0">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl font-bold text-foreground">Mes gains</h1>
            <p className="text-muted-foreground">Suivez vos revenus en détail</p>
          </div>
          <div className="flex items-center gap-3">
            <Select defaultValue="week">
              <SelectTrigger className="w-40">
                <Calendar className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Cette semaine</SelectItem>
                <SelectItem value="month">Ce mois</SelectItem>
                <SelectItem value="year">Cette année</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="p-2 rounded-lg bg-gold/10">
                    <stat.icon className="h-5 w-5 text-gold" />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-medium ${
                    stat.trend === "up" ? "text-emerald-500" : "text-red-500"
                  }`}>
                    {stat.trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {stat.change}
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.section>

        {/* Chart */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle>Évolution des gains</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyData}>
                    <defs>
                      <linearGradient id="colorGains" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--gold))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--gold))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `${v}€`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => [`${value}€`, "Gains"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="gains"
                      stroke="hsl(var(--gold))"
                      fillOpacity={1}
                      fill="url(#colorGains)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* Recent Transactions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle>Transactions récentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.type === "course" ? "bg-emerald-500/10" :
                      tx.type === "bonus" ? "bg-gold/10" : "bg-red-500/10"
                    }`}>
                      {tx.type === "course" ? <Car className="h-5 w-5 text-emerald-500" /> :
                       tx.type === "bonus" ? <TrendingUp className="h-5 w-5 text-gold" /> :
                       <ArrowDownRight className="h-5 w-5 text-red-500" />}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{tx.description}</div>
                      <div className="text-sm text-muted-foreground">{tx.date}</div>
                    </div>
                  </div>
                  <span className={`font-bold ${
                    tx.amount.startsWith("+") ? "text-emerald-500" : "text-red-500"
                  }`}>
                    {tx.amount}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.section>

        {/* Withdraw Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Button className="w-full gap-2 bg-gold hover:bg-gold/90 text-background h-12">
            <Euro className="h-5 w-5" />
            Demander un virement
          </Button>
        </motion.div>
      </div>
    </DriverLayout>
  );
};

export default DriverEarnings;
