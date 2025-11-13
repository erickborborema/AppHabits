import { useNavigate, useParams } from 'react-router-dom';
import { useHabits } from '@/contexts/HabitContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Edit, Trash2, CheckCircle2, TrendingUp, Calendar, Flame } from 'lucide-react';
import { format, subDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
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
import { toast } from 'sonner';

const diasSemanaCompleto = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const TelaDetalhesHabito = () => {
  const { id } = useParams<{ id: string }>();
  const { getHabitoPorId, excluirHabito, marcarConclusao } = useHabits();
  const navigate = useNavigate();
  const habito = getHabitoPorId(id!);

  if (!habito) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">Hábito não encontrado</p>
          <Button onClick={() => navigate('/habitos')} className="mt-4">
            Voltar
          </Button>
        </div>
      </div>
    );
  }

  const hoje = format(new Date(), 'yyyy-MM-dd');
  const concluidoHoje = habito.historicoConclusoes.some(
    (hc) => hc.data === hoje && hc.concluido
  );

  const totalConcluidos = habito.historicoConclusoes.filter((hc) => hc.concluido).length;

  // Últimos 7 dias para o histórico visual
  const ultimos7Dias = Array.from({ length: 7 }, (_, i) => {
    const data = subDays(new Date(), 6 - i);
    const dataStr = format(data, 'yyyy-MM-dd');
    const concluido = habito.historicoConclusoes.some(
      (hc) => hc.data === dataStr && hc.concluido
    );
    return {
      dia: format(data, 'EEE', { locale: ptBR }),
      data: dataStr,
      concluido,
    };
  });

  const handleExcluir = () => {
    excluirHabito(habito.id);
    toast.success('Hábito excluído com sucesso');
    navigate('/habitos');
  };

  const handleMarcarHoje = () => {
    marcarConclusao(habito.id, !concluidoHoje);
    toast.success(concluidoHoje ? 'Marcado como não concluído' : 'Parabéns! Hábito concluído hoje!');
  };

  return (
    <div className="min-h-screen bg-background pb-6">
      <div className="bg-card border-b border-border/50 shadow-sm">
        <div className="container max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/habitos')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-2xl font-bold">Detalhes do Hábito</h1>
          </div>
        </div>
      </div>

      <div className="container max-w-2xl mx-auto px-4 py-6 space-y-4">
        {/* Informações principais */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{habito.titulo}</CardTitle>
            {habito.categoria && (
              <span className="inline-block w-fit text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full mt-2">
                {habito.categoria}
              </span>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {habito.descricao && (
              <p className="text-muted-foreground">{habito.descricao}</p>
            )}
            <div>
              <p className="text-sm font-medium mb-2">Dias da semana:</p>
              <div className="flex gap-2 flex-wrap">
                {diasSemanaCompleto.map((dia, index) => (
                  <div
                    key={index}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                      habito.diasDaSemana.includes(index)
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {dia}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Estatísticas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Estatísticas
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Flame className="w-6 h-6 text-primary" />
              </div>
              <p className="text-2xl font-bold">{habito.streakAtual}</p>
              <p className="text-xs text-muted-foreground">Sequência atual</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
              <p className="text-2xl font-bold">{habito.melhorStreak}</p>
              <p className="text-xs text-muted-foreground">Melhor sequência</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <p className="text-2xl font-bold">{totalConcluidos}</p>
              <p className="text-xs text-muted-foreground">Total concluídos</p>
            </div>
          </CardContent>
        </Card>

        {/* Histórico semanal */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Últimos 7 dias
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 justify-between">
              {ultimos7Dias.map((dia, index) => (
                <div key={index} className="flex flex-col items-center gap-2">
                  <p className="text-xs text-muted-foreground font-medium">{dia.dia}</p>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      dia.concluido
                        ? 'bg-success text-success-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {dia.concluido ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-current" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Ações */}
        <div className="space-y-3">
          <Button onClick={handleMarcarHoje} className="w-full h-12" size="lg">
            <CheckCircle2 className="w-5 h-5 mr-2" />
            {concluidoHoje ? 'Desmarcar hoje' : 'Marcar hoje como concluído'}
          </Button>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 h-12"
              onClick={() => navigate(`/editar-habito/${habito.id}`)}
            >
              <Edit className="w-4 h-4 mr-2" />
              Editar
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="flex-1 h-12">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Excluir
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Esta ação não pode ser desfeita. O hábito e todo seu histórico serão
                    permanentemente excluídos.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction onClick={handleExcluir} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Excluir
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TelaDetalhesHabito;
