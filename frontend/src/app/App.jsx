import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './providers/ThemeProvider';
import { LanguageProvider } from './providers/I18nProvider';
import { CartProvider } from './providers/CartProvider';
import { AuthProvider } from '../features/admin/hooks/useAuth';
import AppRouter from './router';

function AppProvider({ children }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <CartProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </CartProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRouter />
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
