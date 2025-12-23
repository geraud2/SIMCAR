import { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Navigation, Wallet, User, Menu, X, Power } from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface DriverLayoutProps {
  children: ReactNode;
}

const navItems = [
  { icon: Home, label: "Accueil", path: "/chauffeur" },
  { icon: Navigation, label: "Courses", path: "/chauffeur/courses" },
  { icon: Wallet, label: "Gains", path: "/chauffeur/gains" },
  { icon: User, label: "Profil", path: "/chauffeur/profil" },
];

export const DriverLayout = ({ children }: DriverLayoutProps) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/chauffeur" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold/80 flex items-center justify-center">
              <span className="text-background font-bold text-lg">S</span>
            </div>
            <span className="font-bold text-xl text-foreground">SIMCAR</span>
            <span className="text-xs bg-gold/20 text-gold px-2 py-0.5 rounded-full font-medium">Chauffeur</span>
          </Link>

          {/* Online Status Toggle */}
          <div className="hidden md:flex items-center gap-3 bg-muted/50 px-4 py-2 rounded-full">
            <Power className={`h-4 w-4 ${isOnline ? "text-emerald-500" : "text-muted-foreground"}`} />
            <span className={`text-sm font-medium ${isOnline ? "text-emerald-500" : "text-muted-foreground"}`}>
              {isOnline ? "En ligne" : "Hors ligne"}
            </span>
            <Switch
              checked={isOnline}
              onCheckedChange={setIsOnline}
              className="data-[state=checked]:bg-emerald-500"
            />
          </div>

          {/* Desktop Nav */}
          {/* <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-200 ${
                    isActive
                      ? "bg-gold text-background"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav> */}

          {/* Mobile Menu Button */}
          {/* <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-muted"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button> */}
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-border/50 bg-background"
            >
              {/* Online Toggle Mobile */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
                <div className="flex items-center gap-2">
                  <Power className={`h-5 w-5 ${isOnline ? "text-emerald-500" : "text-muted-foreground"}`} />
                  <span className={`font-medium ${isOnline ? "text-emerald-500" : "text-muted-foreground"}`}>
                    {isOnline ? "En ligne" : "Hors ligne"}
                  </span>
                </div>
                <Switch
                  checked={isOnline}
                  onCheckedChange={setIsOnline}
                  className="data-[state=checked]:bg-emerald-500"
                />
              </div>

              <nav>
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`px-4 py-3 flex items-center gap-3 transition-all duration-200 ${
                        isActive
                          ? "bg-gold/10 text-gold border-l-4 border-gold"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6 pb-24 md:pb-6">
        {children}
      </main>

      {/* Bottom Navigation - Mobile */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-xl border-t border-border/50 safe-area-inset-bottom">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "text-gold"
                    : "text-muted-foreground"
                }`}
              >
                <item.icon className={`h-5 w-5 ${isActive ? "scale-110" : ""}`} />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
