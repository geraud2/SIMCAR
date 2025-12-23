import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Landing & Auth
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";

// Admin pages
import Index from "./pages/Index";
import Clients from "./pages/Clients";
import Chauffeurs from "./pages/Chauffeurs";
import Reservations from "./pages/Reservations";
import Tarifs from "./pages/Tarifs";
import Revenus from "./pages/Revenus";
import Statistiques from "./pages/Statistiques";
import Parametres from "./pages/Parametres";

// Client pages
import ClientHome from "./pages/client/ClientHome";
import ClientBooking from "./pages/client/ClientBooking";
import ClientHistory from "./pages/client/ClientHistory";
import ClientProfile from "./pages/client/ClientProfile";

// Driver pages
import DriverHome from "./pages/driver/DriverHome";
import DriverRides from "./pages/driver/DriverRides";
import DriverEarnings from "./pages/driver/DriverEarnings";
import DriverProfile from "./pages/driver/DriverProfile";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>
          {/* Landing & Auth */}
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<Index />} />
          <Route path="/admin/clients" element={<Clients />} />
          <Route path="/admin/chauffeurs" element={<Chauffeurs />} />
          <Route path="/admin/reservations" element={<Reservations />} />
          <Route path="/admin/tarifs" element={<Tarifs />} />
          <Route path="/admin/revenus" element={<Revenus />} />
          <Route path="/admin/statistiques" element={<Statistiques />} />
          <Route path="/admin/parametres" element={<Parametres />} />

          {/* Client Routes */}
          <Route path="/client" element={<ClientHome />} />
          <Route path="/client/reserver" element={<ClientBooking />} />
          <Route path="/client/historique" element={<ClientHistory />} />
          <Route path="/client/profil" element={<ClientProfile />} />

          {/* Driver Routes */}
          <Route path="/chauffeur" element={<DriverHome />} />
          <Route path="/chauffeur/courses" element={<DriverRides />} />
          <Route path="/chauffeur/gains" element={<DriverEarnings />} />
          <Route path="/chauffeur/profil" element={<DriverProfile />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </QueryClientProvider>
  </BrowserRouter>
);

export default App;
