import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Memes from './pages/Memes';
import MemeDetail from './pages/MemeDetail';
import Cart from './pages/Cart';
import NotFound from './pages/NotFound';
import Header from './components/Header';
import { CartProvider } from './context/CartContext';
import { useAuth } from './hooks/useAuth';

function App() {
  const { user, login, logout } = useAuth();

  const handleLogin = (userData: { username: string; loggedIn: boolean }) => {
    login(userData.username);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <Router>
      <CartProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
          {user?.loggedIn && <Header user={user} onLogout={handleLogout} />}
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route 
                path="/login" 
                element={
                  user?.loggedIn ? 
                  <Navigate to="/dashboard" /> : 
                  <Login onLogin={handleLogin} />
                } 
              />
              
              <Route element={<PrivateRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/memes" element={<Memes />} />
                <Route path="/memes/:id" element={<MemeDetail />} />
                <Route path="/cart" element={<Cart />} />
              </Route>
              
              <Route 
                path="/" 
                element={
                  user?.loggedIn ? 
                  <Navigate to="/dashboard" /> : 
                  <Navigate to="/login" />
                } 
              />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </CartProvider>
    </Router>
  );
}

export default App;
