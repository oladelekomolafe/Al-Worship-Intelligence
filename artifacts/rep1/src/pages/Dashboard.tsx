import { useHealthCheck } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { 
  Activity, 
  Server, 
  Cpu, 
  Globe, 
  ArrowUpRight, 
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const mockChartData = [
  { time: '00:00', requests: 120, latency: 45 },
  { time: '04:00', requests: 150, latency: 50 },
  { time: '08:00', requests: 400, latency: 80 },
  { time: '12:00', requests: 800, latency: 120 },
  { time: '16:00', requests: 650, latency: 90 },
  { time: '20:00', requests: 300, latency: 60 },
  { time: '24:00', requests: 180, latency: 45 },
];

const mockEvents = [
  { id: 1, type: 'success', message: 'Deployment #492 completed', time: '2 mins ago' },
  { id: 2, type: 'warning', message: 'High CPU usage on Node-01', time: '15 mins ago' },
  { id: 3, type: 'success', message: 'Database backup successful', time: '1 hour ago' },
  { id: 4, type: 'success', message: 'API Gateway updated', time: '3 hours ago' },
];

export default function Dashboard() {
  const { data: healthData, isLoading, error, refetch } = useHealthCheck();

  const isHealthy = healthData?.status === 'ok';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">System Overview</h1>
          <p className="text-muted-foreground mt-2">Real-time metrics and system health status.</p>
        </div>
        <Button onClick={() => refetch()} variant="outline" className="gap-2 rounded-xl">
          <Activity className="w-4 h-4" />
          Refresh Metrics
        </Button>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <motion.div variants={itemVariants}>
          <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">API Status</p>
                  <div className="flex items-center gap-2">
                    {isLoading ? (
                      <div className="w-24 h-8 bg-muted animate-pulse rounded" />
                    ) : error ? (
                      <span className="text-2xl font-bold text-destructive">Offline</span>
                    ) : (
                      <span className="text-2xl font-bold text-foreground capitalize">{healthData?.status || 'Unknown'}</span>
                    )}
                  </div>
                </div>
                <div className={`p-3 rounded-xl ${isHealthy ? 'bg-emerald-500/10 text-emerald-500' : 'bg-destructive/10 text-destructive'}`}>
                  {isHealthy ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-emerald-500 font-medium">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                <span>100% Uptime</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Global Requests</p>
                  <p className="text-2xl font-bold text-foreground">24.5k</p>
                </div>
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <Globe className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-emerald-500 font-medium">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                <span>+12.5% this week</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Avg Latency</p>
                  <p className="text-2xl font-bold text-foreground">42ms</p>
                </div>
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                  <Server className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-emerald-500 font-medium">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                <span>-5ms improvement</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Active Nodes</p>
                  <p className="text-2xl font-bold text-foreground">12/12</p>
                </div>
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                  <Cpu className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-muted-foreground font-medium">
                <span>All systems nominal</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="border-border/50 shadow-sm h-full flex flex-col">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-display">Network Traffic</CardTitle>
              <CardDescription>Requests per minute over the last 24 hours</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="time" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '8px',
                      boxShadow: 'var(--shadow-md)'
                    }}
                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="requests" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorRequests)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-border/50 shadow-sm h-full">
            <CardHeader>
              <CardTitle className="text-lg font-display">Recent Events</CardTitle>
              <CardDescription>System logs and notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockEvents.map((event, i) => (
                  <div key={event.id} className="flex gap-4 relative">
                    {i !== mockEvents.length - 1 && (
                      <div className="absolute left-[11px] top-8 bottom-[-24px] w-[2px] bg-border/50" />
                    )}
                    <div className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center border-4 border-card shrink-0 mt-0.5
                      ${event.type === 'success' ? 'bg-emerald-500' : 'bg-amber-500'}
                    `} />
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-foreground leading-tight">{event.message}</p>
                      <p className="text-xs text-muted-foreground">{event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full mt-6 text-sm text-primary">
                View All Logs
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
