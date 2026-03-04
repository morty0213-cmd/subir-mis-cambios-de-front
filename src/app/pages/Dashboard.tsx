import { motion } from "motion/react";
import {
  TrendingUp,
  DollarSign,
  Eye,
  Heart,
  Users,
  Rocket,
  Code2,
  GitBranch,
  Activity,
  Clock
} from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const viewsData = [
  { date: "Lun", views: 1200 },
  { date: "Mar", views: 1900 },
  { date: "Mié", views: 1600 },
  { date: "Jue", views: 2400 },
  { date: "Vie", views: 2100 },
  { date: "Sáb", views: 2800 },
  { date: "Dom", views: 3200 },
];

const projectEngagementData = [
  { name: "FinanceFlow", engagement: 85 },
  { name: "ShopSmart", engagement: 72 },
  { name: "Neural AI", engagement: 91 },
  { name: "MediConnect", engagement: 68 },
];

const techStackData = [
  { name: "React", value: 35, color: "#61DAFB" },
  { name: "TypeScript", value: 25, color: "#3178C6" },
  { name: "Node.js", value: 20, color: "#339933" },
  { name: "Python", value: 12, color: "#3776AB" },
  { name: "Other", value: 8, color: "#718096" },
];

const recentActivity = [
  { type: "investment", project: "FinanceFlow", amount: 5000, time: "hace 2 horas" },
  { type: "like", project: "ShopSmart", user: "Sarah Chen", time: "hace 5 horas" },
  { type: "comment", project: "Neural AI", user: "Marcus Liu", time: "hace 1 día" },
  { type: "view", project: "MediConnect", count: 234, time: "hace 2 días" },
];

export function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2 text-3xl font-bold text-white">Panel de Control</h1>
          <p className="text-gray-400">¡Bienvenido de nuevo, John! Aquí tienes el resumen de tu portafolio.</p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Stats Cards - Top Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3"
          >
            <Card className="border-white/10 bg-gradient-to-br from-blue-950/30 to-blue-900/10 backdrop-blur-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
                  <Eye className="h-6 w-6 text-blue-400" />
                </div>
                <span className="text-sm text-green-400">+12.5%</span>
              </div>
              <p className="text-sm text-gray-400">Vistas Totales</p>
              <h3 className="text-3xl font-bold text-white mt-1">24.5K</h3>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <Card className="border-white/10 bg-gradient-to-br from-purple-950/30 to-purple-900/10 backdrop-blur-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20">
                  <Heart className="h-6 w-6 text-purple-400" />
                </div>
                <span className="text-sm text-green-400">+8.2%</span>
              </div>
              <p className="text-sm text-gray-400">Me gusta Totales</p>
              <h3 className="text-3xl font-bold text-white mt-1">3.2K</h3>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <Card className="border-white/10 bg-gradient-to-br from-green-950/30 to-green-900/10 backdrop-blur-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/20">
                  <DollarSign className="h-6 w-6 text-green-400" />
                </div>
                <span className="text-sm text-green-400">+45%</span>
              </div>
              <p className="text-sm text-gray-400">Fondos Recaudados</p>
              <h3 className="text-3xl font-bold text-white mt-1">$123K</h3>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-3"
          >
            <Card className="border-white/10 bg-gradient-to-br from-orange-950/30 to-orange-900/10 backdrop-blur-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/20">
                  <Code2 className="h-6 w-6 text-orange-400" />
                </div>
                <span className="text-sm text-orange-400">Activos</span>
              </div>
              <p className="text-sm text-gray-400">Proyectos</p>
              <h3 className="text-3xl font-bold text-white mt-1">6</h3>
            </Card>
          </motion.div>

          {/* Views Chart - Large */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-8"
          >
            <Card className="border-white/10 bg-white/5 backdrop-blur-xl p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">Resumen de Vistas</h3>
                  <p className="text-sm text-gray-400">Últimos 7 días</p>
                </div>
                <Button variant="ghost" className="text-gray-400">
                  <Activity className="mr-2 h-4 w-4" />
                  Ver Detalles
                </Button>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={viewsData}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1f',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="views"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorViews)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          {/* Tech Stack Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-4"
          >
            <Card className="border-white/10 bg-white/5 backdrop-blur-xl p-6">
              <h3 className="mb-6 text-lg font-semibold text-white">Tecnologías</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={techStackData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {techStackData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1f',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {techStackData.map((tech) => (
                  <div key={tech.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: tech.color }}
                      />
                      <span className="text-gray-300">{tech.name}</span>
                    </div>
                    <span className="text-gray-400">{tech.value}%</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Project Engagement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="lg:col-span-6"
          >
            <Card className="border-white/10 bg-white/5 backdrop-blur-xl p-6">
              <h3 className="mb-6 text-lg font-semibold text-white">Interacción por Proyecto</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={projectEngagementData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="name" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1f',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="engagement" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="lg:col-span-6"
          >
            <Card className="border-white/10 bg-white/5 backdrop-blur-xl p-6">
              <h3 className="mb-6 text-lg font-semibold text-white">Actividad Reciente</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4 rounded-lg border border-white/5 bg-white/5 p-4">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${activity.type === 'investment' ? 'bg-green-500/20' :
                      activity.type === 'like' ? 'bg-red-500/20' :
                        activity.type === 'comment' ? 'bg-blue-500/20' :
                          'bg-purple-500/20'
                      }`}>
                      {activity.type === 'investment' && <DollarSign className="h-5 w-5 text-green-400" />}
                      {activity.type === 'like' && <Heart className="h-5 w-5 text-red-400" />}
                      {activity.type === 'comment' && <Users className="h-5 w-5 text-blue-400" />}
                      {activity.type === 'view' && <Eye className="h-5 w-5 text-purple-400" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-white">
                        {activity.type === 'investment' && `Nueva inversión de $${activity.amount?.toLocaleString()}`}
                        {activity.type === 'like' && `A ${activity.user} le gustó tu proyecto`}
                        {activity.type === 'comment' && `${activity.user} comentó en tu proyecto`}
                        {activity.type === 'view' && `${activity.count} nuevas vistas`}
                      </p>
                      <p className="text-sm text-gray-400">{activity.project}</p>
                    </div>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Funding Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="lg:col-span-12"
          >
            <Card className="border-white/10 bg-gradient-to-br from-blue-950/20 to-purple-950/20 backdrop-blur-xl p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">Campañas de Financiación Activas</h3>
                  <p className="text-sm text-gray-400">2 proyectos buscando inversión</p>
                </div>
                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                  <Rocket className="mr-2 h-4 w-4" />
                  Iniciar Campaña
                </Button>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-6">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-white">FinanceFlow AI</h4>
                    <span className="text-sm text-green-400">Activa</span>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-gray-400">Progreso</span>
                      <span className="text-white">$45,000 / $100,000</span>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      23 inversores
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      quedan 15 días
                    </span>
                  </div>
                </div>
                <div className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-6">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-white">MediConnect</h4>
                    <span className="text-sm text-green-400">Activa</span>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-gray-400">Progreso</span>
                      <span className="text-white">$78,000 / $150,000</span>
                    </div>
                    <Progress value={52} className="h-2" />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      41 inversores
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      quedan 8 días
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
