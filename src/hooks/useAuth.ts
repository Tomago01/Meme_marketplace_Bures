
import { useLocalStorage } from './useLocalStorage';

interface User {
  username: string;
  loggedIn: boolean;
}

export function useAuth() {
  const [user, setUser] = useLocalStorage<User | null>('memeUser', null);

  const login = (username: string) => {
    const userData: User = {
      username,
      loggedIn: true
    };
    setUser(userData);
    return userData;
  };

  const logout = () => {
    setUser(null);
  };

  const isAuthenticated = () => {
    return user?.loggedIn === true;
  };

  return {
    user,
    login,
    logout,
    isAuthenticated
  };
}