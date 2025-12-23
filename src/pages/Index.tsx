import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { RecentBookings } from "@/components/dashboard/RecentBookings";
import { TopDrivers } from "@/components/dashboard/TopDrivers";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { Car, Users, CalendarCheck, DollarSign, TrendingUp, Clock } from "lucide-react";
import { motion } from "framer-motion";

const Index = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold text-foreground">Tableau de bord</h1>
          <p className="text-muted-foreground mt-1">
            Bienvenue sur votre espace d'administration SIMCAR
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatsCard
            title="Courses aujourd'hui"
            value={156}
            change="+12% vs hier"
            changeType="positive"
            icon={CalendarCheck}
            delay={0.1}
          />
          <StatsCard
            title="Revenus du jour"
            value="4,280€"
            change="+8.2% vs hier"
            changeType="positive"
            icon={DollarSign}
            delay={0.15}
          />
          <StatsCard
            title="Chauffeurs actifs"
            value={24}
            change="sur 32 inscrits"
            changeType="neutral"
            icon={Car}
            delay={0.2}
          />
          <StatsCard
            title="Clients actifs"
            value={1248}
            change="+45 ce mois"
            changeType="positive"
            icon={Users}
            delay={0.25}
          />
          <StatsCard
            title="Taux d'acceptation"
            value="94%"
            change="+2.1%"
            changeType="positive"
            icon={TrendingUp}
            delay={0.3}
          />
          <StatsCard
            title="Temps moyen"
            value="4.2 min"
            change="d'attente"
            changeType="neutral"
            icon={Clock}
            delay={0.35}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RevenueChart />
          <ActivityChart />
        </div>

        {/* Bookings and Drivers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecentBookings />
          </div>
          <TopDrivers />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;
