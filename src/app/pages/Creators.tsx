import { motion } from "motion/react";
import { Heart, Coffee, Camera, Sparkles, TrendingUp } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { mockProjects } from "../data/mockData";
import { Badge } from "../components/ui/badge";
import { Link } from "react-router";

export function Creators() {
    // Simulamos datos de proyectos en proceso para mostrar sus avances
    const projectsInDevelopment = mockProjects.map(p => ({
        ...p,
        // Simulamos un progreso de desarrollo basado en su popularidad para darle realismo
        developmentProgress: Math.min(Math.floor((p.views / 20000) * 100) + 20, 95),
        // Simulamos fotos de avance (usamos la principal y 2 genéricas de código/UI)
        progressPhotos: [
            p.image,
            "https://images.unsplash.com/photo-1668091818168-61a18ea51275?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwYXBwbGljYXRpb24lMjBtb2NrdXB8ZW58MXx8fHwxNzcyNDU0NDUzfDA&ixlib=rb-4.1.0&q=80&w=400&utm_source=figma&utm_medium=referral",
            "https://images.unsplash.com/photo-1758411898021-ef0dadaaa295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXNoYm9hcmQlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzcyMzM5NDU2fDA&ixlib=rb-4.1.0&q=80&w=400&utm_source=figma&utm_medium=referral",
        ]
    }));

    return (
        <div className="min-h-screen bg-[#0a0a0f] py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12 text-center"
                >
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400 backdrop-blur-sm">
                        <Sparkles className="h-4 w-4" />
                        <span>Proyectos en Desarrollo</span>
                    </div>
                    <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
                        Descubre y Apoya el Futuro
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg text-gray-400">
                        Explora proyectos prometedores en fase de creación. Revisa sus avances, mira imágenes exclusivas del proceso y ayuda a los desarrolladores a hacerlos realidad.
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    {projectsInDevelopment.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="flex h-full flex-col overflow-hidden border-white/10 bg-white/5 backdrop-blur-xl transition-all hover:bg-white/10">
                                {/* Project Header Image */}
                                <div className="relative aspect-video overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
                                    <div className="absolute bottom-4 left-4 flex gap-2">
                                        <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                                            {project.category}
                                        </Badge>
                                        {project.funding && (
                                            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                                                <TrendingUp className="mr-1 h-3 w-3" />
                                                Buscando Fondos
                                            </Badge>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-1 flex-col p-6">
                                    {/* Project Info */}
                                    <div className="mb-6">
                                        <Link to={`/project/${project.id}`}>
                                            <h3 className="text-2xl font-bold text-white hover:text-blue-400 mb-2 transition-colors">
                                                {project.title}
                                            </h3>
                                        </Link>
                                        <p className="text-gray-400 line-clamp-2">
                                            {project.description}
                                        </p>
                                    </div>

                                    {/* Progress Section */}
                                    <div className="mb-6 rounded-xl border border-white/5 bg-black/20 p-4">
                                        <div className="mb-3 flex items-center justify-between text-sm">
                                            <span className="text-gray-300 font-medium">Progreso del Desarrollo</span>
                                            <span className="text-blue-400">{project.developmentProgress}%</span>
                                        </div>
                                        <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                                                style={{ width: `${project.developmentProgress}%` }}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                                <Camera className="h-4 w-4" />
                                                <span>Capturas del Proceso</span>
                                            </div>
                                            <div className="flex gap-2">
                                                {project.progressPhotos.map((photo, i) => (
                                                    <div key={i} className="relative aspect-video flex-1 overflow-hidden rounded-md border border-white/10 group cursor-pointer">
                                                        <img src={photo} alt={`Progreso ${i + 1}`} className="h-full w-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Spacer to push creator to bottom */}
                                    <div className="flex-1" />

                                    {/* Creator & Actions Footer */}
                                    <div className="border-t border-white/10 pt-4 mt-auto">
                                        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                                            {/* Creator Info */}
                                            <Link to={`/profile/${project.author.username}`} className="flex items-center gap-3 group">
                                                <Avatar className="h-10 w-10 border border-white/10 group-hover:border-blue-500 transition-colors">
                                                    <AvatarImage src={project.author.avatar} />
                                                    <AvatarFallback>{project.author.name[0]}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">{project.author.name}</p>
                                                    <p className="text-xs text-gray-400">@{project.author.username}</p>
                                                </div>
                                            </Link>

                                            {/* Actions */}
                                            <div className="flex gap-2 w-full sm:w-auto">
                                                <Button className="flex-1 sm:flex-none bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                                                    <Heart className="mr-2 h-4 w-4" />
                                                    Apoyar
                                                </Button>
                                                <Button variant="outline" className="flex-1 sm:flex-none border-white/10 bg-white/5 text-white hover:bg-white/10 relative group" title="Comprar un café al desarrollador">
                                                    <Coffee className="h-4 w-4" />
                                                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 rounded bg-gray-800 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none whitespace-nowrap">
                                                        Donar Café
                                                    </span>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
