import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface GoogleUser {
  name: string;
  email: string;
  picture: string;
  sub: string; // Google's unique user ID
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: GoogleUser | null;
  login: (googleUser?: GoogleUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<GoogleUser | null>(null);

  useEffect(() => {
    const authStatus = sessionStorage.getItem('fakeNewsAuth');
    const savedUser = sessionStorage.getItem('fakeNewsUser');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      if (savedUser) {
        try { setUser(JSON.parse(savedUser)); } catch { /* ignore */ }
      }
    }
  }, []);

  const login = (googleUser?: GoogleUser) => {
    setIsAuthenticated(true);
    sessionStorage.setItem('fakeNewsAuth', 'true');
    if (googleUser) {
      setUser(googleUser);
      sessionStorage.setItem('fakeNewsUser', JSON.stringify(googleUser));
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    sessionStorage.removeItem('fakeNewsAuth');
    sessionStorage.removeItem('fakeNewsUser');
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
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
