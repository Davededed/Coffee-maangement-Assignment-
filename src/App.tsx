import React, { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { Router, Route, useRouter } from '@/components/Router';
import { Navbar } from '@/components/Navbar';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { HomePage } from '@/pages/HomePage';
import { ProductsPage } from '@/pages/ProductsPage';
import { SignUpForm } from '@/components/SignUpForm';
import { LoginForm } from '@/components/LoginForm';
import { useAuth } from '@/hooks/useAuth';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function AppRoutes() {
  const { user, login, logout } = useAuth();
  const { currentPath, navigate } = useRouter();

  const handleAuthSuccess = (username: string) => {
    login(username);
  };

  const handleLogout = () => {
    logout();
  };

  // Redirect authenticated users away from auth pages
  useEffect(() => {
    if (user && (currentPath === '/login' || currentPath === '/signup')) {
      navigate('/products');
    }
  }, [user, currentPath, navigate]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={handleLogout} />
      
      <Route path="/" element={<HomePage />} />
      <Route 
        path="/signup" 
        element={
          user ? null : <SignUpForm onSuccess={handleAuthSuccess} />
        } 
      />
      <Route 
        path="/login" 
        element={
          user ? null : <LoginForm onSuccess={handleAuthSuccess} />
        } 
      />
      <Route
        path="/products"
        element={
          <ProtectedRoute>
            <ProductsPage />
          </ProtectedRoute>
        }
      />
      
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
          loading: {
            iconTheme: {
              primary: '#f59e0b',
              secondary: '#fff',
            },
          },
        }}
      />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppRoutes />
      </Router>
    </QueryClientProvider>
  );
}

export default App;