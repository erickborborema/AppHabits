import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const TelaInicial = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary px-4">
      <div className="text-center animate-fade-in">
        <div className="flex justify-center mb-6">
          <CheckCircle2 className="w-20 h-20 text-primary-foreground" strokeWidth={1.5} />
        </div>
        <h1 className="text-5xl font-bold text-primary-foreground mb-3 tracking-tight">
          Habits
        </h1>
        <p className="text-primary-foreground/80 text-lg font-light">
          Transforme sua vida, um hábito por vez
        </p>
      </div>
    </div>
  );
};

export default TelaInicial;
