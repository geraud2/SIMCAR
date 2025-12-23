import { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  DollarSign,
  MapPin,
  Moon,
  Plane,
  Route,
  Clock,
  Car,
  Save,
  RotateCcw,
} from "lucide-react";

const Tarifs = () => {
  const [tarifs, setTarifs] = useState({
    pricePerKm: 1.85,
    minimumFare: 8.0,
    baseFare: 3.5,
    waitingTimePerMin: 0.5,
    supplements: {
      night: { enabled: true, amount: 5.0 },
      airport: { enabled: true, amount: 10.0 },
      longDistance: { enabled: true, amount: 15.0 },
      luggage: { enabled: false, amount: 3.0 },
      pet: { enabled: false, amount: 5.0 },
    },
    zones: {
      paris: { enabled: true, multiplier: 1.0 },
      suburbs: { enabled: true, multiplier: 1.2 },
      airport: { enabled: true, multiplier: 1.5 },
    },
  });

  const handleSupplementToggle = (key: string) => {
    setTarifs((prev) => ({
      ...prev,
      supplements: {
        ...prev.supplements,
        [key]: {
          ...prev.supplements[key as keyof typeof prev.supplements],
          enabled: !prev.supplements[key as keyof typeof prev.supplements].enabled,
        },
      },
    }));
  };

  const handleZoneToggle = (key: string) => {
    setTarifs((prev) => ({
      ...prev,
      zones: {
        ...prev.zones,
        [key]: {
          ...prev.zones[key as keyof typeof prev.zones],
          enabled: !prev.zones[key as keyof typeof prev.zones].enabled,
        },
      },
    }));
  };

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
            <h1 className="text-3xl font-bold text-foreground">Tarifs</h1>
            <p className="text-muted-foreground mt-1">
              Configurez les prix et suppléments
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <RotateCcw className="w-4 h-4 mr-2" />
              Réinitialiser
            </Button>
            <Button variant="gold">
              <Save className="w-4 h-4 mr-2" />
              Enregistrer
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Base Pricing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Tarifs de base</h2>
                <p className="text-sm text-muted-foreground">Prix standards par course</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Route className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Prix au kilomètre</p>
                    <p className="text-xs text-muted-foreground">Tarif par km parcouru</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={tarifs.pricePerKm}
                    onChange={(e) =>
                      setTarifs((prev) => ({
                        ...prev,
                        pricePerKm: parseFloat(e.target.value),
                      }))
                    }
                    className="w-24 text-right"
                    step="0.01"
                  />
                  <span className="text-muted-foreground">€</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Car className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Prise en charge</p>
                    <p className="text-xs text-muted-foreground">Frais de base par course</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={tarifs.baseFare}
                    onChange={(e) =>
                      setTarifs((prev) => ({
                        ...prev,
                        baseFare: parseFloat(e.target.value),
                      }))
                    }
                    className="w-24 text-right"
                    step="0.5"
                  />
                  <span className="text-muted-foreground">€</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Tarif minimum</p>
                    <p className="text-xs text-muted-foreground">Montant minimum facturé</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={tarifs.minimumFare}
                    onChange={(e) =>
                      setTarifs((prev) => ({
                        ...prev,
                        minimumFare: parseFloat(e.target.value),
                      }))
                    }
                    className="w-24 text-right"
                    step="0.5"
                  />
                  <span className="text-muted-foreground">€</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Temps d'attente</p>
                    <p className="text-xs text-muted-foreground">Par minute d'attente</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={tarifs.waitingTimePerMin}
                    onChange={(e) =>
                      setTarifs((prev) => ({
                        ...prev,
                        waitingTimePerMin: parseFloat(e.target.value),
                      }))
                    }
                    className="w-24 text-right"
                    step="0.1"
                  />
                  <span className="text-muted-foreground">€</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Supplements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Suppléments</h2>
                <p className="text-sm text-muted-foreground">Frais additionnels optionnels</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Moon className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Supplément nuit</p>
                    <p className="text-xs text-muted-foreground">22h - 6h</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={tarifs.supplements.night.amount}
                      onChange={(e) =>
                        setTarifs((prev) => ({
                          ...prev,
                          supplements: {
                            ...prev.supplements,
                            night: { ...prev.supplements.night, amount: parseFloat(e.target.value) },
                          },
                        }))
                      }
                      className="w-20 text-right"
                      step="0.5"
                      disabled={!tarifs.supplements.night.enabled}
                    />
                    <span className="text-muted-foreground">€</span>
                  </div>
                  <Switch
                    checked={tarifs.supplements.night.enabled}
                    onCheckedChange={() => handleSupplementToggle("night")}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Plane className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Supplément aéroport</p>
                    <p className="text-xs text-muted-foreground">CDG, Orly, Beauvais</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={tarifs.supplements.airport.amount}
                      onChange={(e) =>
                        setTarifs((prev) => ({
                          ...prev,
                          supplements: {
                            ...prev.supplements,
                            airport: { ...prev.supplements.airport, amount: parseFloat(e.target.value) },
                          },
                        }))
                      }
                      className="w-20 text-right"
                      step="0.5"
                      disabled={!tarifs.supplements.airport.enabled}
                    />
                    <span className="text-muted-foreground">€</span>
                  </div>
                  <Switch
                    checked={tarifs.supplements.airport.enabled}
                    onCheckedChange={() => handleSupplementToggle("airport")}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Route className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Longue distance</p>
                    <p className="text-xs text-muted-foreground">{">"}50 km</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={tarifs.supplements.longDistance.amount}
                      onChange={(e) =>
                        setTarifs((prev) => ({
                          ...prev,
                          supplements: {
                            ...prev.supplements,
                            longDistance: { ...prev.supplements.longDistance, amount: parseFloat(e.target.value) },
                          },
                        }))
                      }
                      className="w-20 text-right"
                      step="0.5"
                      disabled={!tarifs.supplements.longDistance.enabled}
                    />
                    <span className="text-muted-foreground">€</span>
                  </div>
                  <Switch
                    checked={tarifs.supplements.longDistance.enabled}
                    onCheckedChange={() => handleSupplementToggle("longDistance")}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Zones */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Zones tarifaires</h2>
                <p className="text-sm text-muted-foreground">Multiplicateurs par zone géographique</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-secondary/50">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-medium text-foreground">Paris intra-muros</p>
                  <Switch
                    checked={tarifs.zones.paris.enabled}
                    onCheckedChange={() => handleZoneToggle("paris")}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-sm">Multiplicateur:</span>
                  <Input
                    type="number"
                    value={tarifs.zones.paris.multiplier}
                    onChange={(e) =>
                      setTarifs((prev) => ({
                        ...prev,
                        zones: {
                          ...prev.zones,
                          paris: { ...prev.zones.paris, multiplier: parseFloat(e.target.value) },
                        },
                      }))
                    }
                    className="w-20 text-right"
                    step="0.1"
                    disabled={!tarifs.zones.paris.enabled}
                  />
                  <span className="text-muted-foreground">x</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-secondary/50">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-medium text-foreground">Banlieue</p>
                  <Switch
                    checked={tarifs.zones.suburbs.enabled}
                    onCheckedChange={() => handleZoneToggle("suburbs")}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-sm">Multiplicateur:</span>
                  <Input
                    type="number"
                    value={tarifs.zones.suburbs.multiplier}
                    onChange={(e) =>
                      setTarifs((prev) => ({
                        ...prev,
                        zones: {
                          ...prev.zones,
                          suburbs: { ...prev.zones.suburbs, multiplier: parseFloat(e.target.value) },
                        },
                      }))
                    }
                    className="w-20 text-right"
                    step="0.1"
                    disabled={!tarifs.zones.suburbs.enabled}
                  />
                  <span className="text-muted-foreground">x</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-secondary/50">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-medium text-foreground">Aéroports</p>
                  <Switch
                    checked={tarifs.zones.airport.enabled}
                    onCheckedChange={() => handleZoneToggle("airport")}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-sm">Multiplicateur:</span>
                  <Input
                    type="number"
                    value={tarifs.zones.airport.multiplier}
                    onChange={(e) =>
                      setTarifs((prev) => ({
                        ...prev,
                        zones: {
                          ...prev.zones,
                          airport: { ...prev.zones.airport, multiplier: parseFloat(e.target.value) },
                        },
                      }))
                    }
                    className="w-20 text-right"
                    step="0.1"
                    disabled={!tarifs.zones.airport.enabled}
                  />
                  <span className="text-muted-foreground">x</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Tarifs;
