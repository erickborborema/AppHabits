import React, { createContext, useContext, useState, useEffect } from 'react';
import { Habit } from '@/types/habit';
import { format, isToday, parseISO, startOfDay } from 'date-fns';

type HabitContextType = {
  habitos: Habit[];
  adicionarHabito: (habito: Omit<Habit, 'id' | 'criadoEm' | 'streakAtual' | 'melhorStreak' | 'historicoConclusoes'>) => void;
  atualizarHabito: (id: string, habito: Partial<Habit>) => void;
  excluirHabito: (id: string) => void;
  marcarConclusao: (id: string, concluido: boolean) => void;
  getHabitoPorId: (id: string) => Habit | undefined;
};

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export const HabitProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [habitos, setHabitos] = useState<Habit[]>([]);

  // Carregar hábitos do localStorage
  useEffect(() => {
    const stored = localStorage.getItem('habits_data');
    if (stored) {
      setHabitos(JSON.parse(stored));
    }
  }, []);

  // Salvar hábitos no localStorage
  useEffect(() => {
    if (habitos.length > 0) {
      localStorage.setItem('habits_data', JSON.stringify(habitos));
    }
  }, [habitos]);

  const adicionarHabito = (novoHabito: Omit<Habit, 'id' | 'criadoEm' | 'streakAtual' | 'melhorStreak' | 'historicoConclusoes'>) => {
    const habito: Habit = {
      ...novoHabito,
      id: crypto.randomUUID(),
      criadoEm: new Date().toISOString(),
      streakAtual: 0,
      melhorStreak: 0,
      historicoConclusoes: [],
    };
    setHabitos((prev) => [...prev, habito]);
  };

  const atualizarHabito = (id: string, habitoAtualizado: Partial<Habit>) => {
    setHabitos((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...habitoAtualizado } : h))
    );
  };

  const excluirHabito = (id: string) => {
    setHabitos((prev) => prev.filter((h) => h.id !== id));
    // Se não houver mais hábitos, limpar localStorage
    if (habitos.length === 1) {
      localStorage.removeItem('habits_data');
    }
  };

  const marcarConclusao = (id: string, concluido: boolean) => {
    const hoje = format(new Date(), 'yyyy-MM-dd');
    
    setHabitos((prev) =>
      prev.map((habito) => {
        if (habito.id !== id) return habito;

        const historicoAtualizado = [...habito.historicoConclusoes];
        const indiceHoje = historicoAtualizado.findIndex((h) => h.data === hoje);

        if (indiceHoje >= 0) {
          historicoAtualizado[indiceHoje] = { data: hoje, concluido };
        } else {
          historicoAtualizado.push({ data: hoje, concluido });
        }

        // Calcular streak atual
        let streakAtual = 0;
        const historicoOrdenado = [...historicoAtualizado].sort(
          (a, b) => new Date(b.data).getTime() - new Date(a.data).getTime()
        );

        for (const registro of historicoOrdenado) {
          if (registro.concluido) {
            streakAtual++;
          } else {
            break;
          }
        }

        const melhorStreak = Math.max(habito.melhorStreak, streakAtual);

        return {
          ...habito,
          historicoConclusoes: historicoAtualizado,
          streakAtual,
          melhorStreak,
        };
      })
    );
  };

  const getHabitoPorId = (id: string) => {
    return habitos.find((h) => h.id === id);
  };

  return (
    <HabitContext.Provider
      value={{
        habitos,
        adicionarHabito,
        atualizarHabito,
        excluirHabito,
        marcarConclusao,
        getHabitoPorId,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (context === undefined) {
    throw new Error('useHabits deve ser usado dentro de um HabitProvider');
  }
  return context;
};
