import { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Globe,
  Bell,
  Shield,
  CreditCard,
  Save,
  AlertTriangle,
} from "lucide-react";

const Parametres = () => {
  const [settings, setSettings] = useState({
    company: {
      name: "SIMCAR VTC",
      email: "contact@simcar.com",
      phone: "+33 1 23 45 67 89",
      address: "15 Avenue des Champs-Élysées, 75008 Paris",
      website: "https://simcar.com",
    },
    notifications: {
      newBooking: true,
      bookingCancellation: true,
      driverStatusChange: true,
      paymentReceived: true,
      dailyReport: true,
      weeklyReport: false,
    },
    security: {
      twoFactorAuth: true,
      sessionTimeout: 30,
      ipWhitelist: false,
    },
    maintenance: {
      enabled: false,
      message: "Le service est temporairement indisponible pour maintenance.",
    },
  });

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
            <h1 className="text-3xl font-bold text-foreground">Paramètres</h1>
            <p className="text-muted-foreground mt-1">
              Configuration générale de la plateforme
            </p>
          </div>
          <Button variant="gold">
            <Save className="w-4 h-4 mr-2" />
            Enregistrer les modifications
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Company Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Informations entreprise</h2>
                <p className="text-sm text-muted-foreground">Coordonnées et identité</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Nom de l'entreprise
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={settings.company.name}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        company: { ...prev.company, name: e.target.value },
                      }))
                    }
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="email"
                    value={settings.company.email}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        company: { ...prev.company, email: e.target.value },
                      }))
                    }
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Téléphone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={settings.company.phone}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        company: { ...prev.company, phone: e.target.value },
                      }))
                    }
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Adresse</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Textarea
                    value={settings.company.address}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        company: { ...prev.company, address: e.target.value },
                      }))
                    }
                    className="pl-10 min-h-[80px]"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Site web</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={settings.company.website}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        company: { ...prev.company, website: e.target.value },
                      }))
                    }
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
                <p className="text-sm text-muted-foreground">Alertes et rapports automatiques</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  key: "newBooking",
                  label: "Nouvelle réservation",
                  description: "Recevoir une alerte pour chaque nouvelle demande",
                },
                {
                  key: "bookingCancellation",
                  label: "Annulation de course",
                  description: "Être notifié des annulations",
                },
                {
                  key: "driverStatusChange",
                  label: "Changement statut chauffeur",
                  description: "Suivi des connexions/déconnexions",
                },
                {
                  key: "paymentReceived",
                  label: "Paiement reçu",
                  description: "Confirmation des encaissements",
                },
                {
                  key: "dailyReport",
                  label: "Rapport quotidien",
                  description: "Résumé envoyé chaque soir",
                },
                {
                  key: "weeklyReport",
                  label: "Rapport hebdomadaire",
                  description: "Synthèse de la semaine",
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                  <Switch
                    checked={
                      settings.notifications[item.key as keyof typeof settings.notifications]
                    }
                    onCheckedChange={(checked) =>
                      setSettings((prev) => ({
                        ...prev,
                        notifications: { ...prev.notifications, [item.key]: checked },
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Sécurité</h2>
                <p className="text-sm text-muted-foreground">Protection et accès</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Authentification à deux facteurs
                  </p>
                  <p className="text-xs text-muted-foreground">Sécurité renforcée pour les admins</p>
                </div>
                <Switch
                  checked={settings.security.twoFactorAuth}
                  onCheckedChange={(checked) =>
                    setSettings((prev) => ({
                      ...prev,
                      security: { ...prev.security, twoFactorAuth: checked },
                    }))
                  }
                />
              </div>

              <div className="p-3 rounded-lg bg-secondary/50">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-foreground">Expiration de session</p>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={settings.security.sessionTimeout}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          security: {
                            ...prev.security,
                            sessionTimeout: parseInt(e.target.value),
                          },
                        }))
                      }
                      className="w-20 text-right"
                    />
                    <span className="text-muted-foreground text-sm">min</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Déconnexion automatique après inactivité
                </p>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div>
                  <p className="text-sm font-medium text-foreground">Restriction par IP</p>
                  <p className="text-xs text-muted-foreground">
                    Limiter l'accès à certaines adresses IP
                  </p>
                </div>
                <Switch
                  checked={settings.security.ipWhitelist}
                  onCheckedChange={(checked) =>
                    setSettings((prev) => ({
                      ...prev,
                      security: { ...prev.security, ipWhitelist: checked },
                    }))
                  }
                />
              </div>
            </div>
          </motion.div>

          {/* Maintenance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-warning" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Mode maintenance</h2>
                <p className="text-sm text-muted-foreground">Suspension temporaire du service</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-warning/10 border border-warning/20">
                <div>
                  <p className="text-sm font-medium text-foreground">Activer le mode maintenance</p>
                  <p className="text-xs text-muted-foreground">
                    Les nouvelles réservations seront désactivées
                  </p>
                </div>
                <Switch
                  checked={settings.maintenance.enabled}
                  onCheckedChange={(checked) =>
                    setSettings((prev) => ({
                      ...prev,
                      maintenance: { ...prev.maintenance, enabled: checked },
                    }))
                  }
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Message de maintenance
                </label>
                <Textarea
                  value={settings.maintenance.message}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      maintenance: { ...prev.maintenance, message: e.target.value },
                    }))
                  }
                  placeholder="Message affiché aux utilisateurs..."
                  className="min-h-[100px]"
                  disabled={!settings.maintenance.enabled}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Parametres;
