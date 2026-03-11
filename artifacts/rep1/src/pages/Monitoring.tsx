import { motion } from "framer-motion";
import { Server, Activity, Database, Cloud } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const services = [
  { name: "API Gateway", status: "Operational", uptime: "99.99%", load: 45, icon: Cloud },
  { name: "Main Database", status: "Operational", uptime: "99.95%", load: 68, icon: Database },
  { name: "Authentication", status: "Degraded", uptime: "98.50%", load: 92, icon: Activity },
  { name: "Storage Service", status: "Operational", uptime: "100%", load: 24, icon: Server },
];

export default function Monitoring() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">Service Monitoring</h1>
        <p className="text-muted-foreground mt-2">Detailed view of microservices and infrastructure.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {services.map((service, i) => (
          <motion.div 
            key={service.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-border/50 shadow-sm hover:shadow-md transition-all duration-300 group">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-muted group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{service.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className={`w-2 h-2 rounded-full ${service.status === 'Operational' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                        <span className="text-sm text-muted-foreground">{service.status}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-muted-foreground">Uptime</span>
                    <p className="text-lg font-semibold">{service.uptime}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-muted-foreground">Current Load</span>
                    <span className="font-medium">{service.load}%</span>
                  </div>
                  <Progress 
                    value={service.load} 
                    className="h-2" 
                    indicatorClassName={
                      service.load > 90 ? "bg-destructive" : 
                      service.load > 70 ? "bg-amber-500" : 
                      "bg-primary"
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
