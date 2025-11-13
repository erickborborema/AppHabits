import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { HabitProvider } from "./contexts/HabitContext";
import TelaInicial from "./pages/TelaInicial";
import TelaLogin from "./pages/TelaLogin";
import TelaHabitos from "./pages/TelaHabitos";
import TelaNovoHabito from "./pages/TelaNovoHabito";
import TelaDetalhesHabito from "./pages/TelaDetalhesHabito";
import TelaEditarHabito from "./pages/TelaEditarHabito";
import TelaPerfil from "./pages/TelaPerfil";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <HabitProvider>
            <Routes>
              <Route path="/" element={<TelaInicial />} />
              <Route path="/login" element={<TelaLogin />} />
              <Route
                path="/habitos"
                element={
                  <ProtectedRoute>
                    <TelaHabitos />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/novo-habito"
                element={
                  <ProtectedRoute>
                    <TelaNovoHabito />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/habito/:id"
                element={
                  <ProtectedRoute>
                    <TelaDetalhesHabito />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/editar-habito/:id"
                element={
                  <ProtectedRoute>
                    <TelaEditarHabito />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/perfil"
                element={
                  <ProtectedRoute>
                    <TelaPerfil />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </HabitProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
