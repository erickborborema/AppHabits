import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useHabits } from '@/contexts/HabitContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, LogOut, Target, TrendingUp } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const TelaPerfil = () => {
  const { user, logout } = useAuth();
  const { habitos } = useHabits();
  const navigate = useNavigate();

  const totalHabitos = habitos.length;
  const totalConclusoes = habitos.reduce(
    (acc, h) => acc + h.historicoConclusoes.filter((hc) => hc.concluido).length,
    0
  );

  const mediaConclusoesPorDia =
    totalHabitos > 0 ? (totalConclusoes / Math.max(totalHabitos, 1)).toFixed(1) : 0;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const iniciais = user?.nome
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'UH';

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-card border-b border-border/50 shadow-sm">
        <div className="container max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/habitos')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-2xl font-bold">Perfil</h1>
          </div>
        </div>
      </div>

      <div className="container max-w-2xl mx-auto px-4 py-6 space-y-4">
        {/* Informações do Usuário */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-primary-foreground">{iniciais}</span>
              </div>
              <h2 className="text-2xl font-bold mb-1">{user?.nome}</h2>
              <p className="text-muted-foreground">{user?.email}</p>
            </div>
          </CardContent>
        </Card>

        {/* Estatísticas Gerais */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Estatísticas Gerais
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <p className="text-3xl font-bold">{totalHabitos}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {totalHabitos === 1 ? 'Hábito cadastrado' : 'Hábitos cadastrados'}
              </p>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
              <p className="text-3xl font-bold">{mediaConclusoesPorDia}</p>
              <p className="text-sm text-muted-foreground mt-1">Média por hábito</p>
            </div>
          </CardContent>
        </Card>

        {/* Ações */}
        <Card>
          <CardHeader>
            <CardTitle>Conta</CardTitle>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="w-full h-12">
                  <LogOut className="w-5 h-5 mr-2" />
                  Sair da conta
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Deseja sair?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Você será desconectado e redirecionado para a tela de login.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction onClick={handleLogout}>Sair</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground pt-4">
          <p>Habits v1.0</p>
          <p className="mt-1">Transforme sua vida, um hábito por vez</p>
        </div>
      </div>
    </div>
  );
};

export default TelaPerfil;
