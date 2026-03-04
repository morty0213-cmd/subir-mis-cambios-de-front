import { useState } from "react";
import { Link } from "react-router";
import { Code2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card } from "../components/ui/card";
import { Label } from "../components/ui/label";

export function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Login con", email, password);
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0d1117] px-4 py-12 sm:px-6 lg:px-8">
            <div className="w-full max-w-[340px]">
                {/* Logo and Title */}
                <div className="mb-6 flex flex-col items-center gap-6">
                    <Link to="/" className="flex flex-col items-center gap-2 transition-opacity hover:opacity-90">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg">
                            <Code2 className="h-7 w-7 text-white" />
                        </div>
                    </Link>
                    <h2 className="text-center text-2xl font-light tracking-tight text-white">
                        Iniciar sesión en Ventra
                    </h2>
                </div>

                {/* Login Card */}
                <Card className="border-[#30363d] bg-[#161b22] px-4 py-4 shadow-xl sm:px-5 sm:py-5">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="email" className="text-sm font-medium text-gray-200">
                                Nombre de usuario o dirección de correo
                            </Label>
                            <Input
                                id="email"
                                type="text"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                className="h-8 border-[#30363d] bg-[#0d1117] text-white shadow-sm focus-visible:border-blue-500 focus-visible:ring-1 focus-visible:ring-blue-500"
                                required
                            />
                        </div>

                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password" className="text-sm font-medium text-gray-200">
                                    Contraseña
                                </Label>
                                <a href="#" className="text-xs text-[#58a6ff] hover:underline">
                                    ¿Olvidaste tu contraseña?
                                </a>
                            </div>
                            <Input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                className="h-8 border-[#30363d] bg-[#0d1117] text-white shadow-sm focus-visible:border-blue-500 focus-visible:ring-1 focus-visible:ring-blue-500"
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            className="mt-4 w-full bg-[#238636] text-sm font-medium text-white hover:bg-[#2ea043] focus:ring-2 focus:ring-[#2ea043] focus:ring-offset-2 focus:ring-offset-[#161b22]"
                        >
                            Iniciar sesión
                        </Button>
                    </form>
                </Card>

                {/* New to Ventra? */}
                <Card className="mt-4 border-[#30363d] bg-[#0d1117] py-4 text-center">
                    <p className="text-sm text-gray-300">
                        ¿Nuevo en Ventra?{" "}
                        <a href="#" className="text-[#58a6ff] hover:underline">
                            Crear una cuenta
                        </a>
                        .
                    </p>
                </Card>

                {/* Footer links */}
                <div className="mt-16 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-gray-500">
                    <a href="#" className="hover:text-blue-500 hover:underline">Términos</a>
                    <a href="#" className="hover:text-blue-500 hover:underline">Privacidad</a>
                    <a href="#" className="hover:text-blue-500 hover:underline">Documentación</a>
                    <a href="#" className="hover:text-blue-500 hover:underline">Contactar soporte</a>
                </div>
            </div>
        </div>
    );
}
