import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiShoppingCart, FiExternalLink, FiCopy, FiStar, FiCheck } from 'react-icons/fi';
import { fetchMemes } from '../api/memes';
import MemeCard from '../components/MemeCard';
import useCart from '../hooks/useCart';

const MemeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  
  const [meme, setMeme] = useState<any>(null);
  const [relatedMemes, setRelatedMemes] = useState<any[]>([]);
  const [allMemes, setAllMemes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    loadMemeData();
  }, [id]);

  const loadMemeData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await fetchMemes();
      
      if (result.success) {
        setAllMemes(result.data);
        
        const foundMeme = result.data.find((m: any) => m.id === id);
        
        if (foundMeme) {
          setMeme(foundMeme);
          
          const related = result.data
            .filter((m: any) => 
              m.id !== id && 
              m.category === foundMeme.category
            )
            .slice(0, 3);
          
          setRelatedMemes(related);
        } else {
          throw new Error('Meme nebyl nalezen');
        }
      } else {
        throw new Error(result.error || 'Nepodařilo se načíst data');
      }
    } catch (error: any) {
      console.error('Error loading meme:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (meme) {
      const memeToAdd = {
        id: meme.id,
        name: meme.name,
        url: meme.url,
        width: meme.width,
        height: meme.height,
        box_count: meme.box_count || 2,
        rating: meme.rating,
        category: meme.category,
        price: meme.rating * 25
      };
      
      addItem(memeToAdd);
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  const handleCopyLink = () => {
    if (meme) {
      navigator.clipboard.writeText(meme.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleRetry = () => {
    loadMemeData();
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <button 
          onClick={handleBack}
          className="btn-secondary mb-6 flex items-center"
        >
          <FiArrowLeft className="mr-2" />
          Zpět
        </button>
        
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-8 border border-gray-100 dark:border-gray-800">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/3 mb-6"></div>
            <div className="h-96 bg-gray-300 dark:bg-gray-700 rounded mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-24 bg-gray-200 dark:bg-gray-800 rounded"></div>
              <div className="h-24 bg-gray-200 dark:bg-gray-800 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !meme) {
    return (
      <div className="container mx-auto px-4 py-8">
        <button 
          onClick={handleBack}
          className="btn-secondary mb-6 flex items-center"
        >
          <FiArrowLeft className="mr-2" />
          Zpět
        </button>
        
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-red-700 dark:text-red-400 mb-4">
            {error || 'Meme nebyl nalezen'}
          </h2>
          <p className="text-red-600 dark:text-red-300 mb-6">
            ID: <code className="bg-white dark:bg-gray-800 px-2 py-1 rounded">{id}</code>
          </p>
          <div className="flex gap-3 justify-center">
            <button 
              onClick={handleRetry}
              className="btn-primary"
            >
              Zkusit znovu
            </button>
            <button 
              onClick={handleBack}
              className="btn-secondary"
            >
              Zpět na seznam
            </button>
          </div>
        </div>
      </div>
    );
  }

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

  const categoryColor = getCategoryColor(meme.category);
  const memePrice = meme.rating * 25;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Navigace */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <button 
          onClick={handleBack}
          className="btn-secondary flex items-center"
        >
          <FiArrowLeft className="mr-2" />
          Zpět na seznam
        </button>
        
        <div className="flex gap-2">
          <button
            onClick={handleCopyLink}
            className={`btn-secondary flex items-center ${copied ? 'bg-green-500 text-white hover:bg-green-600 dark:bg-green-700 dark:hover:bg-green-600' : ''}`}
          >
            <FiCopy className="mr-2" />
            {copied ? 'Zkopírováno!' : 'Kopírovat odkaz'}
          </button>
          
          <Link 
            to={meme.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center"
          >
            <FiExternalLink className="mr-2" />
            Otevřít originál
          </Link>
        </div>
      </div>

      {/* Hlavní obsah */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden mb-8 border border-gray-100 dark:border-gray-800">
        {/* Hlavička s názvem */}
        <div className="p-6 md:p-8 border-b border-gray-100 dark:border-gray-700">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-3">
                {meme.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3">
                <span className={`px-3 py-1.5 rounded-full text-sm font-bold ${categoryColor}`}>
                  {meme.category}
                </span>
                <div className="flex items-center">
                  <div className="flex text-yellow-500 dark:text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FiStar 
                        key={i} 
                        className={i < Math.floor(meme.rating) ? "fill-current" : ""}
                        size={18}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-gray-700 dark:text-gray-300 font-semibold">
                    {meme.rating.toFixed(1)} / 5
                  </span>
                </div>
              </div>
            </div>
            
            <div className="text-center lg:text-right">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-3">
                {memePrice} Kč
              </div>
              <div className="h-12"></div>
            </div>
          </div>
        </div>

        {/* Obrázek a detaily */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 md:p-8">
          {/* Velký obrázek */}
          <div className="lg:col-span-2">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
              <img 
                src={meme.url} 
                alt={meme.name}
                className="w-full h-auto max-h-[500px] object-contain p-4"
                loading="eager"
              />
            </div>
            
            {/* Metadata */}
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Šířka</div>
                <div className="text-xl font-bold text-gray-800 dark:text-gray-100">{meme.width}px</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Výška</div>
                <div className="text-xl font-bold text-gray-800 dark:text-gray-100">{meme.height}px</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Box Count</div>
                <div className="text-xl font-bold text-gray-800 dark:text-gray-100">{meme.box_count || 'N/A'}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Rozlišení</div>
                <div className="text-xl font-bold text-gray-800 dark:text-gray-100">
                  {(meme.width * meme.height / 1000000).toFixed(1)} MP
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar s informacemi */}
          <div className="space-y-6">
            {/* Informace o memu */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
              <h3 className="text-lg font-bold text-blue-800 dark:text-blue-300 mb-4 flex items-center">
                <span className="mr-2">📝</span>
                Informace o memu
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">ID:</span>
                  <code className="font-mono bg-white dark:bg-gray-800 px-2 py-1 rounded text-sm text-gray-800 dark:text-gray-200">
                    {meme.id}
                  </code>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">Kategorie:</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{meme.category}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">Hodnocení:</span>
                  <div className="flex items-center">
                    <span className="text-yellow-500 dark:text-yellow-400 mr-1">{meme.rating.toFixed(1)}</span>
                    <FiStar className="text-yellow-500 dark:text-yellow-400" />
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">Poměr stran:</span>
                  <span className="text-gray-800 dark:text-gray-200">{(meme.width / meme.height).toFixed(2)}:1</span>
                </div>
              </div>
            </div>

            {/* Cena a nákup */}
            <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
              <h3 className="text-lg font-bold text-green-800 dark:text-green-300 mb-4 flex items-center">
                <span className="mr-2">💰</span>
                Cena a nákup
              </h3>
              <div className="mb-4">
                <div className="text-2xl font-bold text-green-700 dark:text-green-400 mb-2 text-center">
                  {memePrice} Kč
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-4">
                  Cena vypočtena: {meme.rating} × 25 Kč
                </p>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={addedToCart}
                className={`w-full flex items-center justify-center py-3 text-lg font-semibold rounded-lg transition-colors ${
                  addedToCart 
                    ? 'bg-green-600 text-white hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 cursor-default' 
                    : 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600'
                }`}
              >
                {addedToCart ? (
                  <>
                    <FiCheck className="mr-2" />
                    Přidáno do košíku
                  </>
                ) : (
                  <>
                    <FiShoppingCart className="mr-2" />
                    Přidat do košíku
                  </>
                )}
              </button>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-3">
                Doprava zdarma • Okamžité stažení
              </p>
            </div>

            {/* Statistiky */}
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
              <h3 className="text-lg font-bold text-purple-800 dark:text-purple-300 mb-4 flex items-center">
                <span className="mr-2">📊</span>
                Statistiky
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Velikost obrázku:</span>
                  <span className="font-medium text-gray-800 dark:text-gray-200">
                    {Math.round((meme.width * meme.height) / 1000)}k px²
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Kvalita:</span>
                  <span className="font-medium text-gray-800 dark:text-gray-200">
                    {meme.width > 800 && meme.height > 800 ? 'Vysoká' : 'Střední'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Typ:</span>
                  <span className="font-medium text-gray-800 dark:text-gray-200">Obrázek (JPG/PNG)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related memes */}
      {relatedMemes.length > 0 && (
        <div className="mt-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              🔗 Podobné memy v kategorii "{meme.category}"
            </h2>
            <span className="text-gray-500 dark:text-gray-400 text-sm">
              {relatedMemes.length} memů
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedMemes.map((relatedMeme: any) => (
              <MemeCard key={relatedMeme.id} meme={relatedMeme} />
            ))}
          </div>
          <div className="text-center mt-6">
            <Link 
              to={`/memes?category=${meme.category}`}
              className="btn-secondary inline-flex items-center"
            >
              Zobrazit všechny memy v kategorii {meme.category}
              <FiArrowLeft className="ml-2 rotate-180" />
            </Link>
          </div>
        </div>
      )}

      {/* Navigační tlačítka dole */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-3">
          <button 
            onClick={handleBack}
            className="btn-secondary flex items-center justify-center"
          >
            <FiArrowLeft className="mr-2" />
            Zpět na seznam memů
          </button>
          
          <Link 
            to="/memes"
            className="btn-secondary flex items-center justify-center"
          >
            Procházet všechny memy
          </Link>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handleAddToCart}
            disabled={addedToCart}
            className={`flex items-center justify-center px-6 py-3 rounded-lg text-lg font-semibold transition-colors ${
              addedToCart 
                ? 'bg-green-600 text-white hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 cursor-default' 
                : 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600'
            }`}
          >
            {addedToCart ? (
              <>
                <FiCheck className="mr-2" />
                Přidáno ({memePrice} Kč)
              </>
            ) : (
              <>
                <FiShoppingCart className="mr-2" />
                Přidat do košíku ({memePrice} Kč)
              </>
            )}
          </button>
          
          <Link 
            to="/cart"
            className="btn-secondary flex items-center justify-center"
          >
            Zobrazit košík
          </Link>
        </div>
      </div>

      {/* Informační box */}
      <div className="mt-8 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6">
        <h3 className="text-lg font-bold text-yellow-800 dark:text-yellow-300 mb-3 flex items-center">
          <span className="mr-2">ℹ️</span>
          O tomto memu
        </h3>
        <p className="text-yellow-700 dark:text-yellow-300 mb-2">
          Tento meme je součástí kolekce z <strong>ImgFlip API</strong>. Všechny memy jsou 
          dostupné pro nekomerční použití.
        </p>
        <p className="text-yellow-700 dark:text-yellow-300">
          Po přidání do košíku a nákupu získáte přístup k plné velikosti obrázku.
        </p>
      </div>
    </div>
  );
};

export default MemeDetail;
