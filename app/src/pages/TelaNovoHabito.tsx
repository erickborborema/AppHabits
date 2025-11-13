import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHabits } from '@/contexts/HabitContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const diasSemana = [
  { label: 'Dom', valor: 0 },
  { label: 'Seg', valor: 1 },
  { label: 'Ter', valor: 2 },
  { label: 'Qua', valor: 3 },
  { label: 'Qui', valor: 4 },
  { label: 'Sex', valor: 5 },
  { label: 'Sáb', valor: 6 },
];

const TelaNovoHabito = () => {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('');
  const [diasSelecionados, setDiasSelecionados] = useState<number[]>([]);
  const { adicionarHabito } = useHabits();
  const navigate = useNavigate();

  const toggleDia = (dia: number) => {
    setDiasSelecionados((prev) =>
      prev.includes(dia) ? prev.filter((d) => d !== dia) : [...prev, dia]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!titulo.trim()) {
      toast.error('O título é obrigatório');
      return;
    }

    if (diasSelecionados.length === 0) {
      toast.error('Selecione pelo menos um dia da semana');
      return;
    }

    adicionarHabito({
      titulo: titulo.trim(),
      descricao: descricao.trim() || undefined,
      categoria: categoria.trim() || undefined,
      diasDaSemana: diasSelecionados,
    });

    toast.success('Hábito criado com sucesso!');
    navigate('/habitos');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-card border-b border-border/50 shadow-sm">
        <div className="container max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/habitos')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-2xl font-bold">Novo Hábito</h1>
          </div>
        </div>
      </div>

      <div className="container max-w-2xl mx-auto px-4 py-6">
        <Card>
          <CardHeader>
            <CardTitle>Crie um novo hábito</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="titulo">
                  Título <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="titulo"
                  placeholder="Ex: Meditar pela manhã"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="descricao">Descrição (opcional)</Label>
                <Textarea
                  id="descricao"
                  placeholder="Descreva seu hábito..."
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="categoria">Categoria (opcional)</Label>
                <Input
                  id="categoria"
                  placeholder="Ex: Saúde, Produtividade, Bem-estar"
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  className="h-11"
                />
              </div>

              <div className="space-y-3">
                <Label>
                  Dias da semana <span className="text-destructive">*</span>
                </Label>
                <div className="flex gap-2 flex-wrap">
                  {diasSemana.map((dia) => (
                    <Button
                      key={dia.valor}
                      type="button"
                      variant={diasSelecionados.includes(dia.valor) ? 'default' : 'outline'}
                      className="flex-1 min-w-[60px]"
                      onClick={() => toggleDia(dia.valor)}
                    >
                      {dia.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => navigate('/habitos')}
                >
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1">
                  Salvar Hábito
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TelaNovoHabito;
