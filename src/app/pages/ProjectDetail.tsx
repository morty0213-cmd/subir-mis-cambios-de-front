import { useParams, Link } from "react-router";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ExternalLink,
  Play,
  Heart,
  Eye,
  Share2,
  DollarSign,
  TrendingUp,
  Users,
  Calendar,
  Code2,
  Star,
  MessageSquare
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { mockProjects } from "../data/mockData";
import { Card } from "../components/ui/card";

export function ProjectDetail() {
  const { id } = useParams();
  const project = mockProjects.find(p => p.id === id) || mockProjects[0];

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Back Button */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/">
            <Button variant="ghost" className="text-gray-400 hover:text-white">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver a Proyectos
            </Button>
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Project Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex-1">
                  <h1 className="mb-2 text-3xl font-bold text-white sm:text-4xl">
                    {project.title}
                  </h1>
                  <p className="text-lg text-gray-400">{project.description}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 text-gray-400 hover:text-red-500"
                >
                  <Heart className="h-6 w-6" />
                </Button>
              </div>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {project.views.toLocaleString()} vistas
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="h-4 w-4" />
                  {project.likes.toLocaleString()} me gusta
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Actualizado hace 2 días
                </span>
              </div>
            </motion.div>

            {/* Live Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <Card className="overflow-hidden border-white/10 bg-white/5 p-1 backdrop-blur-xl">
                <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#1a1a1f]">
                  {/* Browser Chrome */}
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#0f0f14] px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="h-3 w-3 rounded-full bg-red-500/80" />
                        <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                        <div className="h-3 w-3 rounded-full bg-green-500/80" />
                      </div>
                      <div className="ml-4 flex-1 rounded bg-white/5 px-4 py-1.5 text-sm text-gray-400">
                        https://demo.ventra.app/{id}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Preview */}
                  <div className="relative aspect-video bg-gradient-to-br from-blue-900/20 to-purple-900/20">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                      <Button size="lg" className="bg-blue-500 hover:bg-blue-600">
                        <Play className="mr-2 h-5 w-5" fill="white" />
                        Ver Demo en Vivo
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="mb-6 w-full justify-start border-b border-white/10 bg-transparent p-0">
                  <TabsTrigger
                    value="overview"
                    className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 data-[state=active]:text-white"
                  >
                    Resumen
                  </TabsTrigger>
                  <TabsTrigger
                    value="tech"
                    className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 data-[state=active]:text-white"
                  >
                    Tecnologías
                  </TabsTrigger>
                  <TabsTrigger
                    value="reviews"
                    className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 data-[state=active]:text-white"
                  >
                    Reseñas
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                    <h3 className="mb-4 text-lg font-semibold text-white">Sobre este proyecto</h3>
                    <div className="space-y-4 text-gray-300">
                      <p>
                        Esta plataforma revolucionaria combina tecnología de punta con un diseño centrado en el usuario
                        para ofrecer una experiencia excepcional. Construida con las mejores prácticas modernas y una
                        arquitectura escalable, está lista para su despliegue en producción.
                      </p>
                      <p>
                        El proyecto incluye documentación completa, pruebas automatizadas, tuberías de CI/CD y
                        guías de despliegue. Todo el código es limpio, está bien comentado y sigue los estándares de la industria.
                      </p>
                    </div>
                  </Card>

                  <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                    <h3 className="mb-4 text-lg font-semibold text-white">Características Clave</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>Sincronización de datos en tiempo real y actualizaciones en vivo</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>Panel de analíticas e informes avanzados</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>Autenticación y autorización seguras</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>Diseño responsivo para todos los dispositivos</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>Integración de API y servicios de terceros</span>
                      </li>
                    </ul>
                  </Card>
                </TabsContent>

                <TabsContent value="tech" className="space-y-6">
                  <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                    <h3 className="mb-4 text-lg font-semibold text-white">Tecnologías Utilizadas</h3>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                      {project.techStack.map((tech, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-4"
                        >
                          <div
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: tech.color }}
                          />
                          <span className="font-medium text-white">{tech.name}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </TabsContent>

                <TabsContent value="reviews" className="space-y-4">
                  <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-white">Reseñas de Usuarios</h3>
                        <div className="mt-1 flex items-center gap-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                          <span className="text-sm text-gray-400">4.9 (23 reseñas)</span>
                        </div>
                      </div>
                      <Button className="bg-gradient-to-r from-blue-500 to-purple-600">
                        Escribir Reseña
                      </Button>
                    </div>

                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="rounded-lg border border-white/10 bg-white/5 p-4">
                          <div className="mb-2 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarImage src={`https://i.pravatar.cc/150?img=${i}`} />
                                <AvatarFallback>U</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-white">User {i}</p>
                                <div className="flex">
                                  {[...Array(5)].map((_, j) => (
                                    <Star key={j} className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                                  ))}
                                </div>
                              </div>
                            </div>
                            <span className="text-xs text-gray-500">hace {i} días</span>
                          </div>
                          <p className="text-sm text-gray-300">
                            ¡Excelente proyecto! Código limpio y gran documentación.
                            Definitivamente lo recomendaría a cualquiera que busque una solución lista para producción.
                          </p>
                        </div>
                      ))}
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Author Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <div className="mb-4 flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={project.author.avatar} />
                      <AvatarFallback>{project.author.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-white">{project.author.name}</p>
                      <p className="text-sm text-gray-400">@{project.author.username}</p>
                    </div>
                  </div>
                  <Link to={`/profile/${project.author.username}`}>
                    <Button variant="outline" className="w-full border-white/10 bg-white/5 text-white hover:bg-white/10">
                      Ver Perfil
                    </Button>
                  </Link>
                </Card>
              </motion.div>

              {/* Pricing/Investment Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="border-white/10 bg-gradient-to-br from-blue-950/30 to-purple-950/30 p-6 backdrop-blur-xl">
                  {project.status === "Buscando Inversión" && project.funding ? (
                    <>
                      <div className="mb-4 flex items-center gap-2 text-green-400">
                        <TrendingUp className="h-5 w-5" />
                        <span className="font-semibold">Buscando Inversión</span>
                      </div>
                      <div className="mb-4">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-2xl font-bold text-white">
                            ${project.funding.current.toLocaleString()}
                          </span>
                          <span className="text-sm text-gray-400">
                            de ${project.funding.goal.toLocaleString()}
                          </span>
                        </div>
                        <Progress
                          value={(project.funding.current / project.funding.goal) * 100}
                          className="h-2"
                        />
                      </div>
                      <div className="mb-4 flex items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          23 inversores
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          quedan 15 días
                        </span>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                        <DollarSign className="mr-2 h-5 w-5" />
                        Invertir Ahora
                      </Button>
                    </>
                  ) : project.status === "En Venta" && project.price ? (
                    <>
                      <div className="mb-4 flex items-center gap-2 text-green-400">
                        <DollarSign className="h-5 w-5" />
                        <span className="font-semibold">En Venta</span>
                      </div>
                      <div className="mb-4">
                        <span className="text-3xl font-bold text-white">
                          ${project.price.toLocaleString()}
                        </span>
                        <p className="text-sm text-gray-400">Compra única</p>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                        <DollarSign className="mr-2 h-5 w-5" />
                        Comprar Licencia
                      </Button>
                    </>
                  ) : (
                    <>
                      <Badge className="mb-4 bg-white/10 text-gray-300">
                        {project.status}
                      </Badge>
                      <p className="mb-4 text-sm text-gray-400">
                        Este proyecto está actualmente en modo portafolio. Contacta al autor para consultas.
                      </p>
                      <Button variant="outline" className="w-full border-white/10 bg-white/5 text-white hover:bg-white/10">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Contactar Autor
                      </Button>
                    </>
                  )}
                </Card>
              </motion.div>

              {/* Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Card className="border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <h3 className="mb-4 font-semibold text-white">Compartir Proyecto</h3>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start border-white/10 bg-white/5 text-white hover:bg-white/10">
                      <Share2 className="mr-2 h-4 w-4" />
                      Compartir
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-white/10 bg-white/5 text-white hover:bg-white/10">
                      <Code2 className="mr-2 h-4 w-4" />
                      Ver Código
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
