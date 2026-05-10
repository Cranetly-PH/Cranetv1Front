import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  type: 'business' | 'supplier' | 'guest';
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  signup: (email: string, password: string, name: string, type: 'business' | 'supplier' | 'guest') => Promise<void>;
  logout: () => void;
  switchRole: (newRole: 'business' | 'supplier') => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Mock authentication - in production this would call your backend
    await new Promise(resolve => setTimeout(resolve, 500));

    setUser({
      id: '1',
      email,
      name: email.split('@')[0],
      type: email.includes('business') ? 'business' : email.includes('supplier') ? 'supplier' : 'guest',
    });
  };

  const loginWithGoogle = async () => {
    // Mock Google authentication - in production this would use OAuth
    await new Promise(resolve => setTimeout(resolve, 800));

    setUser({
      id: '2',
      email: 'user@gmail.com',
      name: 'Google User',
      type: 'guest',
      avatar: 'https://via.placeholder.com/150',
    });
  };

  const signup = async (email: string, password: string, name: string, type: 'business' | 'supplier' | 'guest') => {
    // Mock signup - in production this would call your backend
    await new Promise(resolve => setTimeout(resolve, 500));

    setUser({
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      type,
    });
  };

  const switchRole = (newRole: 'business' | 'supplier') => {
    if (user) {
      setUser({
        ...user,
        type: newRole,
      });
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogle, signup, logout, switchRole, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
