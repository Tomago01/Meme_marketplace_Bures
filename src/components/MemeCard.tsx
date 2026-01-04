import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiEye, FiCheck } from 'react-icons/fi';
import useCart from '../hooks/useCart';

interface MemeCardProps {
  meme: {
    id: string;
    name: string;
    url: string;
    width: number;
    height: number;
    box_count: number;
    rating: number;
    category: string;
    price: number;
  };
}

const MemeCard = ({ meme }: MemeCardProps) => {
  const { addItem } = useCart();
  const [addedToCart, setAddedToCart] = useState(false);
  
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

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const memeToAdd = {
      id: meme.id,
      name: meme.name,
      url: meme.url,
      width: meme.width,
      height: meme.height,
      box_count: meme.box_count || 2,
      rating: meme.rating,
      category: meme.category,
      price: memePrice
    };
    
    addItem(memeToAdd);
    
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-800">
      <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img 
          src={meme.url} 
          alt={meme.name}
          className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-2 left-2">
          <span className={`px-2 py-1 text-xs font-bold rounded-full ${categoryColor}`}>
            {meme.category}
          </span>
        </div>
        <div className="absolute top-2 right-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2 py-1 rounded-full">
          <div className="flex items-center">
            <span className="text-yellow-500 dark:text-yellow-400 mr-1">★</span>
            <span className="font-bold text-gray-800 dark:text-gray-100">{meme.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-gray-800 dark:text-gray-100 text-lg mb-2 line-clamp-1" title={meme.name}>
          {meme.name}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
          <div className="flex items-center">
            <span className="mr-3">⭐ {meme.rating.toFixed(1)}</span>
            <span>🖼 {meme.width}×{meme.height}</span>
          </div>
          <span className="font-bold text-blue-600 dark:text-blue-400">
            {memePrice} Kč
          </span>
        </div>
        
        <div className="flex gap-2">
          <Link 
            to={`/memes/${meme.id}`}
            className="flex-1 btn-secondary flex items-center justify-center py-2"
          >
            <FiEye className="mr-2" />
            Detail
          </Link>
          
          <button
            onClick={handleAddToCart}
            disabled={addedToCart}
            className={`flex-1 flex items-center justify-center py-2 rounded-lg transition-colors ${
              addedToCart 
                ? 'bg-green-600 text-white hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 cursor-default' 
                : 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600'
            }`}
          >
            {addedToCart ? (
              <>
                <FiCheck className="mr-2" />
                Přidáno
              </>
            ) : (
              <>
                <FiShoppingCart className="mr-2" />
                Do košíku
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MemeCard;