import { motion } from "motion/react";
import { Link } from "react-router";
import { ExternalLink, Play, Heart, Eye, TrendingUp, DollarSign } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface TechStack {
  name: string;
  color: string;
}

interface LivePreviewCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: TechStack[];
  views: number;
  likes: number;
  funding?: {
    current: number;
    goal: number;
  };
  category: string;
  status: "En Venta" | "Buscando Inversión" | "Portafolio" | "Contratando";
}

export function LivePreviewCard({
  id,
  title,
  description,
  image,
  techStack,
  views,
  likes,
  funding,
  category,
  status,
}: LivePreviewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group relative"
    >
      <Link to={`/project/${id}`}>
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-1 backdrop-blur-xl transition-all duration-300 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
          {/* Glass effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="relative rounded-xl bg-[#0f0f14] p-4">
            {/* Live Preview Window */}
            <div className="relative mb-4 overflow-hidden rounded-lg border border-white/10 bg-[#1a1a1f]">
              {/* Browser Chrome */}
              <div className="flex items-center gap-2 border-b border-white/10 bg-[#0f0f14] px-3 py-2">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                </div>
                <div className="ml-2 flex-1 rounded bg-white/5 px-3 py-1 text-xs text-gray-500">
                  localhost:3000
                </div>
              </div>

              {/* Preview Image */}
              <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-blue-900/20 to-purple-900/20">
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Play Button on Hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/90 backdrop-blur-sm">
                    <Play className="h-8 w-8 text-white" fill="white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Project Info */}
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <h3 className="mb-1 line-clamp-1 text-lg font-semibold text-white">
                    {title}
                  </h3>
                  <p className="line-clamp-2 text-sm text-gray-400">
                    {description}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 text-gray-400 hover:text-red-500"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                >
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {techStack.slice(0, 4).map((tech, index) => (
                  <Badge
                    key={index}
                    className="border-white/10 bg-white/5 text-xs text-gray-300 hover:bg-white/10"
                    style={{ borderColor: `${tech.color}40` }}
                  >
                    <span
                      className="mr-1 inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: tech.color }}
                    />
                    {tech.name}
                  </Badge>
                ))}
                {techStack.length > 4 && (
                  <Badge className="border-white/10 bg-white/5 text-xs text-gray-400">
                    +{techStack.length - 4}
                  </Badge>
                )}
              </div>

              {/* Stats and Status */}
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {views.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    {likes.toLocaleString()}
                  </span>
                </div>

                {status === "Buscando Inversión" && funding ? (
                  <div className="flex items-center gap-1 text-sm">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-gray-300">
                      ${funding.current.toLocaleString()} / ${funding.goal.toLocaleString()}
                    </span>
                  </div>
                ) : status === "En Venta" ? (
                  <Badge className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-400">
                    <DollarSign className="mr-1 h-3 w-3" />
                    En Venta
                  </Badge>
                ) : status === "Contratando" ? (
                  <Badge className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400">
                    Contratando
                  </Badge>
                ) : (
                  <Badge className="bg-white/5 border-white/10 text-gray-400">
                    {status}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
