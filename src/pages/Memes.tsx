import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiFilter, FiRefreshCw } from 'react-icons/fi';
import { fetchMemes, filterMemesByCategory, searchMemes, sortMemes } from '../api/memes';
import MemeCard from '../components/MemeCard';
import SkeletonCard from '../components/SkeletonCard';

// Lokální kategorie
const categories = [
  "animals",
  "celebrities", 
  "gaming",
  "school",
  "funny",
  "movies",
  "tv",
  "sports",
  "technology",
  "random"
];

const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    animals: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-300 dark:border-green-800',
    celebrities: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900 dark:text-purple-300 dark:border-purple-800',
    gaming: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:border-blue-800',
    school: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-300 dark:border-yellow-800',
    funny: 'bg-pink-100 text-pink-800 border-pink-200 dark:bg-pink-900 dark:text-pink-300 dark:border-pink-800',
    movies: 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-900 dark:text-indigo-300 dark:border-indigo-800',
    tv: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-300 dark:border-red-800',
    sports: 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900 dark:text-orange-300 dark:border-orange-800',
    technology: 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900 dark:text-teal-300 dark:border-teal-800',
    random: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600'
  };
  return colors[category] || colors.random;
};

const Memes = () => {
  const [memes, setMemes] = useState<any[]>([]);
  const [filteredMemes, setFilteredMemes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('rating-desc');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    loadMemes();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    if (memes.length > 0) {
      let result = [...memes];
      
      result = searchMemes(result, debouncedSearch);
      result = filterMemesByCategory(result, selectedCategory);
      result = sortMemes(result, sortBy);
      
      setFilteredMemes(result);
    }
  }, [memes, debouncedSearch, selectedCategory, sortBy]);

  const loadMemes = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await fetchMemes();
      
      if (result.success) {
        setMemes(result.data);
        setFilteredMemes(result.data);
      } else {
        throw new Error(result.error || 'Nepodařilo se načíst memy');
      }
    } catch (error: any) {
      console.error('Error loading memes:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    loadMemes();
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSortBy('rating-desc');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">😂 Všechny Memes</h1>
        <div className="flex gap-3">
          <button 
            onClick={handleClearFilters}
            className="btn-secondary"
          >
            Vymazat filtry
          </button>
          <button 
            onClick={handleRetry}
            className="btn-secondary flex items-center"
          >
            <FiRefreshCw className="mr-2" />
            Obnovit data
          </button>
        </div>
      </div>
      
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 mb-8 border border-gray-100 dark:border-gray-800 transition-colors duration-300">
        <h2 className="text-xl font-bold mb-6 flex items-center text-gray-800 dark:text-gray-100">
          <FiFilter className="mr-2" />
          Filtry a vyhledávání
        </h2>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <FiSearch className="inline mr-1" />
            Vyhledávání podle názvu
          </label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Hledat memy..."
            className="input-field"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Kategorie
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  selectedCategory === 'all' 
                    ? 'bg-blue-600 text-white dark:bg-blue-700' 
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                Všechny
              </button>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    selectedCategory === category 
                      ? 'bg-blue-600 text-white dark:bg-blue-700' 
                      : `${getCategoryColor(category).split(' ')[0]} ${getCategoryColor(category).split(' ')[1]} border hover:opacity-90`
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Třídění
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field"
            >
              <option value="rating-desc">Nejlepší rating (sestupně)</option>
              <option value="name-asc">Název A → Z</option>
              <option value="name-desc">Název Z → A</option>
              <option value="size-desc">Největší obrázky</option>
              <option value="size-asc">Nejmenší obrázky</option>
            </select>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-gray-600 dark:text-gray-300">
              Zobrazeno: <strong className="text-gray-800 dark:text-gray-100">{filteredMemes.length}</strong> z <strong className="text-gray-800 dark:text-gray-100">{memes.length}</strong> memů
              {selectedCategory !== 'all' && (
                <span className="ml-4">
                  Kategorie: <span className="font-bold text-gray-800 dark:text-gray-100">{selectedCategory}</span>
                </span>
              )}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {debouncedSearch && `Hledáno: "${debouncedSearch}"`}
            </div>
          </div>
        </div>
      </div>
      
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : error ? (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-red-700 dark:text-red-400 mb-4">Chyba při načítání memů</h2>
          <p className="text-red-600 dark:text-red-300 mb-6">{error}</p>
          <button 
            onClick={handleRetry}
            className="btn-primary"
          >
            Zkusit znovu načíst
          </button>
        </div>
      ) : filteredMemes.length === 0 ? (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-yellow-700 dark:text-yellow-400 mb-4">Žádné memy nenalezeny</h2>
          <p className="text-yellow-600 dark:text-yellow-300 mb-6">
            Pro zadané filtry nebyly nalezeny žádné memy.
          </p>
          <button 
            onClick={handleClearFilters}
            className="btn-primary"
          >
            Zobrazit všechny memy
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredMemes.map((meme: any) => (
              <MemeCard key={meme.id} meme={meme} />
            ))}
          </div>
          
          <div className="mt-8 text-center text-gray-600 dark:text-gray-400">
            <p>
              Zobrazeno všech {filteredMemes.length} memů
              {selectedCategory !== 'all' && ` v kategorii "${selectedCategory}"`}
              {debouncedSearch && ` vyhledáno pro "${debouncedSearch}"`}
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Memes;
