import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBarChart2, FiGrid, FiShoppingCart, FiAward, FiRefreshCw } from 'react-icons/fi';
import { useFetchMemes } from '../hooks/useFetch';
import { getRandomTopMeme } from '../api/memes';
import useCart from '../hooks/useCart';

const Dashboard = () => {
  const [stats, setStats] = useState({
    memeCount: 0,
    categoryCount: 0,
    cartCount: 0,
    topMeme: null as { name: string; rating: number; id: string } | null,
    loading: true,
    error: null as string | null
  });

  const [memes, setMemes] = useState<any[]>([]);
  const { getCartCount } = useCart();
  
  // POUŽITÍ useFetchMemes hooku - teď vrací UŽ ENHANCED MEMY
  const { memes: fetchedMemes, loading: apiLoading, error: apiError, refetch: refetchMemes } = useFetchMemes();

  useEffect(() => {
    if (fetchedMemes.length > 0) {
      setMemes(fetchedMemes);
      
      // Náhodný top meme s ratingem 5
      const topMeme = getRandomTopMeme(fetchedMemes);
      
      const uniqueCategories = [...new Set(fetchedMemes.map((m: any) => m.category))];
      const cartCount = getCartCount();
      
      setStats({
        memeCount: fetchedMemes.length,
        categoryCount: uniqueCategories.length,
        cartCount: cartCount,
        topMeme: topMeme ? {
          name: topMeme.name,
          rating: topMeme.rating,
          id: topMeme.id
        } : null,
        loading: false,
        error: null
      });
    } else if (apiError) {
      setStats(prev => ({
        ...prev,
        loading: false,
        error: apiError
      }));
    }
  }, [fetchedMemes, apiError, getCartCount]);

  const handleRefresh = () => {
    refetchMemes();
  };

  if (stats.loading || apiLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">
          📊 Dashboard - Meme Admin Panel
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 animate-pulse border border-gray-100 dark:border-gray-800">
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
              <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-full"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stats.error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">
          📊 Dashboard - Meme Admin Panel
        </h1>
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
          <h2 className="text-xl font-bold text-red-700 dark:text-red-400 mb-2">
            Chyba při načítání dat
          </h2>
          <p className="text-red-600 dark:text-red-300 mb-4">{stats.error}</p>
          <button 
            onClick={handleRefresh}
            className="btn-primary"
          >
            <FiRefreshCw className="inline mr-2" />
            Zkusit znovu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          📊 Dashboard - Meme Admin Panel
        </h1>
        <div className="flex gap-3">
          <button 
            onClick={handleRefresh}
            className="btn-secondary flex items-center space-x-2"
          >
            <FiRefreshCw />
            <span>Obnovit data</span>
          </button>
          <Link 
            to="/memes" 
            className="btn-primary flex items-center space-x-2"
          >
            <FiGrid />
            <span>Přejít na memy</span>
          </Link>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 border-l-4 border-blue-500 dark:border-blue-600 transition-colors duration-300">
          <div className="flex items-center justify-between mb-4">
            <FiBarChart2 className="text-blue-500 dark:text-blue-400 text-2xl" />
            <span className="text-sm text-gray-500 dark:text-gray-400">Z API</span>
          </div>
          <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-gray-200">
            Počet memů
          </h3>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.memeCount}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Načteno z imgflip.com
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 border-l-4 border-green-500 dark:border-green-600 transition-colors duration-300">
          <div className="flex items-center justify-between mb-4">
            <FiGrid className="text-green-500 dark:text-green-400 text-2xl" />
            <span className="text-sm text-gray-500 dark:text-gray-400">Unikátní</span>
          </div>
          <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-gray-200">
            Počet kategorií
          </h3>
          <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.categoryCount}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            z 10 možných
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 border-l-4 border-purple-500 dark:border-purple-600 transition-colors duration-300">
          <div className="flex items-center justify-between mb-4">
            <FiShoppingCart className="text-purple-500 dark:text-purple-400 text-2xl" />
            <span className="text-sm text-gray-500 dark:text-gray-400">Tvůj košík</span>
          </div>
          <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-gray-200">
            Položek v košíku
          </h3>
          <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{stats.cartCount}</p>
          <Link 
            to="/cart" 
            className="text-sm text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 mt-2 inline-block transition-colors"
          >
            Zobrazit košík →
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 border-l-4 border-yellow-500 dark:border-yellow-600 transition-colors duration-300">
          <div className="flex items-center justify-between mb-4">
            <FiAward className="text-yellow-500 dark:text-yellow-400 text-2xl" />
            <span className="text-sm text-gray-500 dark:text-gray-400">Top rated</span>
          </div>
          <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-gray-200">
            Nejoblíbenější meme
          </h3>
          <p className="text-xl font-bold text-yellow-600 dark:text-yellow-400 mb-1 truncate" title={stats.topMeme?.name}>
            {stats.topMeme?.name || "-"}
          </p>
          <div className="flex items-center">
            <span className="text-yellow-500 dark:text-yellow-400">
              {"★".repeat(Math.floor(stats.topMeme?.rating || 0))}
              {"☆".repeat(5 - Math.floor(stats.topMeme?.rating || 0))}
            </span>
            <span className="ml-2 text-gray-600 dark:text-gray-300">
              {stats.topMeme?.rating?.toFixed(1) || "0.0"}
            </span>
          </div>
          {stats.topMeme?.id && (
            <Link 
              to={`/memes/${stats.topMeme.id}`}
              className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mt-2 inline-block transition-colors"
            >
              Zobrazit detail →
            </Link>
          )}
        </div>
      </div>
      
      {memes.length > 0 && (
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 mb-8 border border-gray-100 dark:border-gray-800 transition-colors duration-300">
          <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-gray-100">
            📸 Náhled memů ({memes.slice(0, 3).length} z {memes.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {memes.slice(0, 3).map((meme: any) => (
              <div key={meme.id} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 transition-colors duration-300">
                <img 
                  src={meme.url} 
                  alt={meme.name}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 dark:text-gray-100 truncate" title={meme.name}>
                    {meme.name}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      meme.category === 'animals' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 
                      meme.category === 'gaming' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' : 
                      meme.category === 'school' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' : 
                      'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                    }`}>
                      {meme.category}
                    </span>
                    <span className="text-yellow-600 dark:text-yellow-400 font-bold">
                      ★ {meme.rating.toFixed(1)}
                    </span>
                  </div>
                  <Link 
                    to={`/memes/${meme.id}`}
                    className="block text-center btn-secondary text-sm mt-4"
                  >
                    Zobrazit detail
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link 
              to="/memes" 
              className="btn-primary inline-block"
            >
              Zobrazit všechny memy ({memes.length})
            </Link>
          </div>
        </div>
      )}

      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800 transition-colors duration-300">
        <h3 className="font-bold text-blue-800 dark:text-blue-300 mb-2">
          ℹ️ Informace o dashboardu
        </h3>
        <p className="text-blue-700 dark:text-blue-300 mb-3">
          Data jsou načtena pomocí vlastního <strong>useFetch</strong> hooku z API: 
          <strong className="dark:text-blue-200"> https://api.imgflip.com/get_memes</strong>
        </p>
        <ul className="text-blue-700 dark:text-blue-300 list-disc pl-5 space-y-1">
          <li>Každý meme má přiřazenou kategorii a rating 1-5</li>
          <li>Cena se vypočítá jako <strong>rating × 25 Kč</strong></li>
          <li>Data se ukládají do localStorage vašeho prohlížeče</li>
          <li><strong>useFetchMemes</strong> hook automaticky načítá a zpracovává data</li>
          <li>Dashboard podporuje <strong>tmavý režim</strong> pro pohodlné prohlížení</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
