import React, { createContext, useContext, useState, useEffect } from 'react';

type AuthContextType = {
  isAuthenticated: boolean;
  user: { email: string; nome: string } | null;
  login: (email: string, senha: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ email: string; nome: string } | null>(null);

  useEffect(() => {
    const storedAuth = localStorage.getItem('habits_auth');
    if (storedAuth === 'true') {
      setIsAuthenticated(true);
      setUser({ email: 'usuario@habitos.com', nome: 'Usuário de Hábitos' });
    }
  }, []);

  const login = (email: string, senha: string): boolean => {
    if (email === 'usuario@habitos.com' && senha === '123456') {
      setIsAuthenticated(true);
      setUser({ email, nome: 'Usuário de Hábitos' });
      localStorage.setItem('habits_auth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('habits_auth');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};
