import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiLock, FiAlertCircle } from 'react-icons/fi';
import logo from '../assets/logo.jpg';

interface LoginProps {
  onLogin: (user: { username: string; loggedIn: boolean }) => void;
}

const Login = ({ onLogin }: LoginProps) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('memeUser');
    if (userData) {
      try {
        const parsedData = JSON.parse(userData);
        if (parsedData?.loggedIn) {
          navigate('/dashboard');
        }
      } catch (error) {
        console.error('Chyba při parsování user data:', error);
        localStorage.removeItem('memeUser');
      }
    }
  }, [navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = (): Record<string, string> => {
    const newErrors: Record<string, string> = {};
    
    if (formData.username.length < 3) {
      newErrors.username = 'Uživatelské jméno musí mít alespoň 3 znaky';
    }
    
    if (formData.password.length < 5) {
      newErrors.password = 'Heslo musí mít alespoň 5 znaků';
    }
    
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length === 0) {
      setTimeout(() => {
        const userData = {
          username: formData.username,
          loggedIn: true
        };
        
        onLogin(userData);
        navigate('/dashboard');
      }, 500);
    } else {
      setErrors(validationErrors);
    }
    
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-950 transition-colors duration-300">
      <div className="max-w-md w-full mx-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl dark:shadow-gray-900/50 p-8 border border-gray-100 dark:border-gray-800 transition-colors duration-300">
          <div className="text-center mb-10">
            {/* Logo místo monogramu MM */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 overflow-hidden border-4 border-blue-500 dark:border-blue-600">
              <img 
                src={logo} 
                alt="Meme Marketplace Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              Meme Marketplace
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Přihlaste se do svého účtu
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Uživatelské jméno
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiUser className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleChange}
                  className={`input-field pl-10 ${errors.username ? 'border-red-500 dark:border-red-400' : ''}`}
                  placeholder="Zadejte uživatelské jméno"
                />
              </div>
              {errors.username && (
                <div className="flex items-center mt-2 text-red-600 dark:text-red-400 text-sm">
                  <FiAlertCircle className="mr-1" />
                  {errors.username}
                </div>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Heslo
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiLock className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`input-field pl-10 ${errors.password ? 'border-red-500 dark:border-red-400' : ''}`}
                  placeholder="Zadejte heslo"
                />
              </div>
              {errors.password && (
                <div className="flex items-center mt-2 text-red-600 dark:text-red-400 text-sm">
                  <FiAlertCircle className="mr-1" />
                  {errors.password}
                </div>
              )}
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                Minimální délka hesla je 5 znaků
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-primary py-3 px-4 text-lg font-medium"
            >
              {isSubmitting ? 'Přihlašování...' : 'Přihlásit se'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;