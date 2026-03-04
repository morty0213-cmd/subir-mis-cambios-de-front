import { useParams } from "react-router";
import { motion } from "motion/react";
import {
  MapPin,
  Link as LinkIcon,
  Mail,
  Calendar,
  Code2,
  Star,
  GitBranch,
  TrendingUp,
  DollarSign,
  Award,
  Users,
  Eye,
  Heart
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { LivePreviewCard } from "../components/LivePreviewCard";
import { mockProjects } from "../data/mockData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const activityData = [
  { month: "Ene", contributions: 45 },
  { month: "Feb", contributions: 52 },
  { month: "Mar", contributions: 48 },
  { month: "Abr", contributions: 61 },
  { month: "May", contributions: 55 },
  { month: "Jun", contributions: 67 },
];

const skills = [
  { name: "React", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "Node.js", level: 85 },
  { name: "Python", level: 80 },
  { name: "PostgreSQL", level: 75 },
];

export function Profile() {
  const { username } = useParams();
  const userProjects = mockProjects.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Profile Header */}
      <div className="relative border-b border-white/10 bg-gradient-to-b from-blue-950/20 to-transparent">
        {/* Cover Image */}
        <div className="h-48 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative -mt-20 pb-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                {/* Avatar */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative"
                >
                  <Avatar className="h-32 w-32 border-4 border-[#0a0a0f] ring-2 ring-blue-500/50">
                    <AvatarImage src="https://images.unsplash.com/photo-1763128516808-785e80c1dd68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBwb3J0cmFpdCUyMGFzaWFuJTIwd29tYW58ZW58MXx8fHwxNzcyNDU0NjA5fDA&ixlib=rb-4.1.0&q=80&w=1080" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-green-500 ring-4 ring-[#0a0a0f]">
                    <Award className="h-4 w-4 text-white" />
                  </div>
                </motion.div>

                {/* Profile Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="space-y-2"
                >
                  <div>
                    <h1 className="text-3xl font-bold text-white">John Doe</h1>
                    <p className="text-gray-400">@{username}</p>
                  </div>
                  <p className="max-w-2xl text-gray-300">
                    Desarrollador Full-stack especializado en IA/ML y tecnologías web modernas.
                    Construyendo el futuro, proyecto a proyecto.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      San Francisco, CA
                    </span>
                    <span className="flex items-center gap-1">
                      <LinkIcon className="h-4 w-4" />
                      johndoe.dev
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Se unió en marzo 2024
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex gap-2"
              >
                <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10">
                  <Mail className="mr-2 h-4 w-4" />
                  Contactar
                </Button>
                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                  Seguir
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Sidebar */}
          <div className="space-y-6 lg:col-span-1">
            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <h3 className="mb-4 font-semibold text-white">Estadísticas</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Code2 className="h-4 w-4" />
                      <span>Proyectos</span>
                    </div>
                    <span className="font-semibold text-white">6</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Eye className="h-4 w-4" />
                      <span>Vistas Totales</span>
                    </div>
                    <span className="font-semibold text-white">24.5K</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Heart className="h-4 w-4" />
                      <span>Me gusta Totales</span>
                    </div>
                    <span className="font-semibold text-white">3.2K</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Users className="h-4 w-4" />
                      <span>Seguidores</span>
                    </div>
                    <span className="font-semibold text-white">1.8K</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400">
                      <DollarSign className="h-4 w-4" />
                      <span>Fondos Recaudados</span>
                    </div>
                    <span className="font-semibold text-white">$123K</span>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <h3 className="mb-4 font-semibold text-white">Habilidades Principales</h3>
                <div className="space-y-4">
                  {skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <h3 className="mb-4 font-semibold text-white">Logros</h3>
                <div className="space-y-3">
                  <Badge className="w-full justify-start bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/30 text-yellow-400 py-2">
                    <Award className="mr-2 h-4 w-4" />
                    Mejor Desarrollador 2024
                  </Badge>
                  <Badge className="w-full justify-start bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400 py-2">
                    <Star className="mr-2 h-4 w-4" />
                    +100K Vistas
                  </Badge>
                  <Badge className="w-full justify-start bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-400 py-2">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    Financiación Exitosa
                  </Badge>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="projects" className="w-full">
              <TabsList className="mb-6 w-full justify-start border-b border-white/10 bg-transparent p-0">
                <TabsTrigger
                  value="projects"
                  className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 data-[state=active]:text-white"
                >
                  Proyectos
                </TabsTrigger>
                <TabsTrigger
                  value="activity"
                  className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 data-[state=active]:text-white"
                >
                  Actividad
                </TabsTrigger>
                <TabsTrigger
                  value="investments"
                  className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 data-[state=active]:text-white"
                >
                  Inversiones
                </TabsTrigger>
              </TabsList>

              <TabsContent value="projects" className="space-y-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="grid grid-cols-1 gap-6"
                >
                  {userProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      <LivePreviewCard {...project} />
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>

              <TabsContent value="activity">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                    <h3 className="mb-6 text-lg font-semibold text-white">Actividad de Contribuciones</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={activityData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="month" stroke="#9CA3AF" />
                        <YAxis stroke="#9CA3AF" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1a1a1f',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px'
                          }}
                        />
                        <Bar dataKey="contributions" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="investments">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-4"
                >
                  <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                    <h3 className="mb-4 text-lg font-semibold text-white">Portafolio de Inversiones</h3>
                    <div className="space-y-4">
                      {[
                        { project: "Plataforma de Analíticas IA", amount: 15000, returns: "+23%" },
                        { project: "App de Salud", amount: 10000, returns: "+18%" },
                        { project: "Solución de E-commerce", amount: 8000, returns: "+31%" },
                      ].map((investment, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-4"
                        >
                          <div>
                            <p className="font-medium text-white">{investment.project}</p>
                            <p className="text-sm text-gray-400">
                              Invirtió ${investment.amount.toLocaleString()}
                            </p>
                          </div>
                          <Badge className="bg-green-500/20 border-green-500/30 text-green-400">
                            {investment.returns}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
