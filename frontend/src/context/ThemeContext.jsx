import { createContext, useState, useEffect, useContext } from 'react';
import { db } from '../config/firebase';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [themeColors, setThemeColors] = useState({
    primary: '#2563EB',      // Blue
    secondary: '#3B82F6',    // Light Blue
    accent: '#60A5FA',       // Lighter Blue
    dark: '#1E40AF',         // Dark Blue
    light: '#DBEAFE',        // Very Light Blue
    headerBg: '#2563EB',     // Header Background
    footerBg: '#1e293b',     // Footer Background
    bannerOverlay: '#2563EB' // Banner Overlay
  });

  const [loading, setLoading] = useState(true);

  // Load theme from Firebase on mount
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const themeDoc = await getDoc(doc(db, 'settings', 'theme'));
        if (themeDoc.exists()) {
          const savedTheme = themeDoc.data();
          setThemeColors(savedTheme);
          applyThemeToDocument(savedTheme);
        } else {
          // Save default theme if not exists
          await setDoc(doc(db, 'settings', 'theme'), themeColors);
          applyThemeToDocument(themeColors);
        }
      } catch (error) {
        console.error('Error loading theme:', error);
        applyThemeToDocument(themeColors);
      } finally {
        setLoading(false);
      }
    };

    loadTheme();

    // Real-time listener for theme changes
    const unsubscribe = onSnapshot(doc(db, 'settings', 'theme'), (doc) => {
      if (doc.exists()) {
        const newTheme = doc.data();
        setThemeColors(newTheme);
        applyThemeToDocument(newTheme);
      }
    });

    return () => unsubscribe();
  }, []);

  // Apply theme colors to CSS variables
  const applyThemeToDocument = (colors) => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', colors.primary);
    root.style.setProperty('--color-secondary', colors.secondary);
    root.style.setProperty('--color-accent', colors.accent);
    root.style.setProperty('--color-dark', colors.dark);
    root.style.setProperty('--color-light', colors.light);
    root.style.setProperty('--color-header-bg', colors.headerBg || colors.primary);
    root.style.setProperty('--color-footer-bg', colors.footerBg || '#1e293b');
    root.style.setProperty('--color-banner-overlay', colors.bannerOverlay || colors.primary);
  };

  // Update theme in Firebase
  const updateTheme = async (newColors) => {
    try {
      await setDoc(doc(db, 'settings', 'theme'), newColors);
      setThemeColors(newColors);
      applyThemeToDocument(newColors);
      return { success: true };
    } catch (error) {
      console.error('Error updating theme:', error);
      return { success: false, error: error.message };
    }
  };

  // Reset to default theme
  const resetTheme = async () => {
    const defaultTheme = {
      primary: '#2563EB',
      secondary: '#3B82F6',
      accent: '#60A5FA',
      dark: '#1E40AF',
      light: '#DBEAFE',
      headerBg: '#2563EB',
      footerBg: '#1e293b',
      bannerOverlay: '#2563EB'
    };
    return await updateTheme(defaultTheme);
  };

  const value = {
    themeColors,
    updateTheme,
    resetTheme,
    loading
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
