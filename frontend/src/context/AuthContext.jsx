import { createContext, useState, useEffect, startTransition } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if admin is logged in
    const adminData = localStorage.getItem('kaushalAdmin');
    if (adminData) {
      try {
        const parsed = JSON.parse(adminData);
        // Check if session is still valid (24 hours)
        const sessionTime = parsed.timestamp;
        const currentTime = new Date().getTime();
        const hoursDiff = (currentTime - sessionTime) / (1000 * 60 * 60);
        
        if (hoursDiff < 24) {
          startTransition(() => {
            setAdmin(parsed);
          });
        } else {
          localStorage.removeItem('kaushalAdmin');
        }
      } catch (error) {
        console.error('Error parsing admin data:', error);
        localStorage.removeItem('kaushalAdmin');
      }
    }
    startTransition(() => {
      setLoading(false);
    });
  }, []);

  const login = (email, password) => {
    // Simple authentication - in production, this should be server-side
    if (email === 'admin@kaushalschoolfurniture.in' && password === 'admin@123') {
      const adminData = {
        email,
        name: 'Admin',
        timestamp: new Date().getTime()
      };
      localStorage.setItem('kaushalAdmin', JSON.stringify(adminData));
      setAdmin(adminData);
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => {
    localStorage.removeItem('kaushalAdmin');
    setAdmin(null);
  };

  const value = {
    admin,
    loading,
    login,
    logout,
    isAuthenticated: !!admin
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
