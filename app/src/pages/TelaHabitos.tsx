import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';
import { useHabits } from '@/contexts/HabitContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, TrendingUp, User } from 'lucide-react';

const TelaHabitos = () => {
  const { habitos, marcarConclusao } = useHabits();
  const navigate = useNavigate();
  const hoje = format(new Date(), 'yyyy-MM-dd');

  const habitosHoje = habitos.filter((h) => {
    const diaDaSemana = new Date().getDay();
    return h.diasDaSemana.includes(diaDaSemana);
  });

  const habitosConcluidosHoje = habitosHoje.filter((h) =>
    h.historicoConclusoes.some((hc) => hc.data === hoje && hc.concluido)
  ).length;

  const handleToggle = (habitoId: string, concluido: boolean) => {
    marcarConclusao(habitoId, concluido);
  };

  const isConcluidoHoje = (habito: typeof habitos[0]) => {
    return habito.historicoConclusoes.some((hc) => hc.data === hoje && hc.concluido);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border/50 shadow-sm">
        <div className="container max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold">Habits</h1>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/perfil')}
              className="rounded-full"
            >
              <User className="w-5 h-5" />
            </Button>
          </div>
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 rounded-full p-2">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  {format(new Date(), "EEEE, dd 'de' MMMM", { locale: ptBR })}
                </p>
                <p className="text-lg font-semibold">
                  {habitosConcluidosHoje} de {habitosHoje.length} hábitos concluídos
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de Hábitos */}
      <div className="container max-w-4xl mx-auto px-4 py-6 pb-24">
        {habitos.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg mb-2">Nenhum hábito cadastrado</p>
            <p className="text-sm text-muted-foreground">
              Comece criando seu primeiro hábito!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {habitos.map((habito) => {
              const concluido = isConcluidoHoje(habito);
              const diaDaSemana = new Date().getDay();
              const habitoHoje = habito.diasDaSemana.includes(diaDaSemana);

              return (
                <Card
                  key={habito.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    concluido ? 'border-success/30 bg-success/5' : 'border-border/50'
                  }`}
                  onClick={() => navigate(`/habito/${habito.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div
                        className="mt-1"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (habitoHoje) {
                            handleToggle(habito.id, !concluido);
                          }
                        }}
                      >
                        <Checkbox
                          checked={concluido}
                          disabled={!habitoHoje}
                          className={concluido ? 'border-success data-[state=checked]:bg-success' : ''}
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold text-lg ${concluido ? 'text-success' : ''}`}>
                          {habito.titulo}
                        </h3>
                        {habito.categoria && (
                          <span className="inline-block mt-1 text-xs bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full">
                            {habito.categoria}
                          </span>
                        )}
                        {habito.streakAtual > 0 && (
                          <p className="text-sm text-muted-foreground mt-2 flex items-center gap-1">
                            🔥 {habito.streakAtual} {habito.streakAtual === 1 ? 'dia' : 'dias'} de
                            sequência
                          </p>
                        )}
                        {!habitoHoje && (
                          <p className="text-xs text-muted-foreground mt-2">
                            Não programado para hoje
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Botão Flutuante */}
      <div className="fixed bottom-6 right-6">
        <Button
          size="lg"
          className="rounded-full h-14 w-14 shadow-lg"
          onClick={() => navigate('/novo-habito')}
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
};

export default TelaHabitos;
