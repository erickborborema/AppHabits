export type Habit = {
  id: string;
  titulo: string;
  descricao?: string;
  categoria?: string;
  diasDaSemana: number[]; // 0 = Domingo ... 6 = Sábado
  criadoEm: string; // ISO date
  streakAtual: number;
  melhorStreak: number;
  historicoConclusoes: {
    data: string; // ISO date (YYYY-MM-DD)
    concluido: boolean;
  }[];
};
