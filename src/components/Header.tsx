import { Link, useNavigate } from 'react-router-dom';
import { FiHome, FiGrid, FiShoppingCart, FiLogOut, FiSun, FiMoon } from 'react-icons/fi';
import useCart from '../hooks/useCart';
import { useDarkMode } from '../hooks/useDarkMode';
import logo from '../assets/logo.jpg'; // PŘIDÁNO

interface HeaderProps {
  user: { username: string; loggedIn: boolean };
  onLogout: () => void;
}

const Header = ({ user, onLogout }: HeaderProps) => {
  const navigate = useNavigate();
  const { getCartCount } = useCart();
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-md dark:bg-gray-800 dark:shadow-gray-900">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link to="/dashboard" className="flex items-center space-x-3">
              {/* Nahrazení ikony logem */}
              <div className="flex items-center space-x-2">
                <img 
                  src={logo} 
                  alt="Meme Marketplace Logo" 
                  className="h-10 w-10 rounded-full object-cover border-2 border-blue-500 dark:border-blue-400"
                />
                <span className="text-xl font-bold text-gray-800 dark:text-white hidden md:inline-block">
                  Meme Marketplace
                </span>
                <span className="text-xl font-bold text-gray-800 dark:text-white md:hidden">
                  MM
                </span>
              </div>
            </Link>
            
            <nav className="hidden md:flex space-x-6">
              <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400">
                Dashboard
              </Link>
              <Link to="/memes" className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400">
                Memes
              </Link>
              <Link to="/cart" className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 relative">
                <span className="flex items-center">
                  <FiShoppingCart className="mr-1" />
                  Košík
                  {getCartCount() > 0 && (
                    <span className="ml-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {getCartCount() > 9 ? '9+' : getCartCount()}
                    </span>
                  )}
                </span>
              </Link>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Tlačítko pro dark mode */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600"
              title={isDarkMode ? "Přepnout na světlý režim" : "Přepnout na tmavý režim"}
            >
              {isDarkMode ? (
                <FiSun className="w-5 h-5 text-yellow-500" />
              ) : (
                <FiMoon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              )}
            </button>
            
            <span className="text-gray-700 dark:text-gray-300 hidden sm:inline">Ahoj, {user.username}!</span>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700"
            >
              <FiLogOut />
              <span className="hidden sm:inline">Odhlásit se</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;