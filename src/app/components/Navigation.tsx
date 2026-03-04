import { Link, useLocation } from "react-router";
import { Search, Code2, User, LayoutDashboard, Heart, Bell } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Navigation() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
              <Code2 className="h-5 w-5 text-white" />
            </div>
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-xl font-bold text-transparent">
              Ventra
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            <Link to="/">
              <Button
                variant="ghost"
                className={`${isActive('/') && !isActive('/dashboard') && !isActive('/creators') ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                Explorar
              </Button>
            </Link>
            <Link to="/creators">
              <Button
                variant="ghost"
                className={`${isActive('/creators') ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                <Heart className="mr-2 h-4 w-4" />
                Apoyar
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button
                variant="ghost"
                className={`${isActive('/dashboard') ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Panel
              </Button>
            </Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="search"
                placeholder="Buscar proyectos..."
                className="w-64 bg-white/5 border-white/10 pl-10 text-white placeholder:text-gray-500 focus:border-blue-500/50 focus:ring-blue-500/20"
              />
            </div>
            <Button variant="ghost" size="icon" className="relative text-gray-400 hover:text-white">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-blue-500"></span>
            </Button>
            <Link to="/login">
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white" title="Iniciar sesión">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
              Subir Proyecto
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
