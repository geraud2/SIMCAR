import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { hour: "6h", courses: 12 },
  { hour: "8h", courses: 45 },
  { hour: "10h", courses: 38 },
  { hour: "12h", courses: 52 },
  { hour: "14h", courses: 35 },
  { hour: "16h", courses: 48 },
  { hour: "18h", courses: 68 },
  { hour: "20h", courses: 55 },
  { hour: "22h", courses: 32 },
];

export const ActivityChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 }}
      className="glass-card p-6"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Activité par heure</h3>
        <p className="text-sm text-muted-foreground">Répartition des courses aujourd'hui</p>
      </div>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" vertical={false} />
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
              cursor={{ fill: "hsl(38, 92%, 50%, 0.1)" }}
            />
            <Bar
              dataKey="courses"
              fill="hsl(38, 92%, 50%)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
