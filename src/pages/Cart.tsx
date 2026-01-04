import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiTrash2, FiPlus, FiMinus, FiArrowLeft, FiCreditCard } from 'react-icons/fi';
import useCart from '../hooks/useCart';

const Cart = () => {
  const { 
    cartItems, 
    removeItem, 
    decreaseCount, 
    addItem,
    clearCart, 
    getTotalPrice,
    getCartCount 
  } = useCart();
  
  const [loading, setLoading] = useState(false);

  const handleIncrease = (item: any) => {
    addItem(item);
  };

  const handleDecrease = (id: string) => {
    decreaseCount(id);
  };

  const handleRemove = (id: string) => {
    if (window.confirm('Opravdu chcete odstranit tuto položku z košíku?')) {
      removeItem(id);
    }
  };

  const handleClearCart = () => {
    if (cartItems.length === 0) return;
    
    if (window.confirm('Opravdu chcete vyprázdnit celý košík?')) {
      clearCart();
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Košík je prázdný!');
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      alert('✅ Nákup úspěšný! Děkujeme za nákup v Meme Marketplace.');
      clearCart();
      setLoading(false);
    }, 1500);
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full mb-6">
            <FiShoppingCart className="w-12 h-12 text-gray-400 dark:text-gray-500" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">🛒 Váš košík je prázdný</h1>
          
          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
            Zatím jste si nevybrali žádné memy. Prohlédněte si naši nabídku a přidejte si nějaké do košíku!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/memes" 
              className="btn-primary flex items-center justify-center px-6 py-3"
            >
              <FiArrowLeft className="mr-2" />
              Procházet memy
            </Link>
            
            <Link 
              to="/dashboard" 
              className="btn-secondary flex items-center justify-center px-6 py-3"
            >
              Zpět na dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center text-gray-800 dark:text-gray-100">
            <FiShoppingCart className="mr-3" />
            Nákupní košík
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            {getCartCount()} {getCartCount() === 1 ? 'položka' : getCartCount() <= 4 ? 'položky' : 'položek'} • Celkem: {getTotalPrice()} Kč
          </p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handleClearCart}
            className="btn-secondary flex items-center"
            disabled={cartItems.length === 0}
          >
            <FiTrash2 className="mr-2" />
            Vyprázdnit košík
          </button>
          
          <Link 
            to="/memes" 
            className="btn-secondary flex items-center"
          >
            <FiArrowLeft className="mr-2" />
            Přidat další
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden border border-gray-100 dark:border-gray-800">
            <div className="hidden md:grid grid-cols-12 gap-4 p-6 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 font-bold text-gray-700 dark:text-gray-300">
              <div className="col-span-6">Produkt</div>
              <div className="col-span-2 text-center">Cena za kus</div>
              <div className="col-span-2 text-center">Množství</div>
              <div className="col-span-2 text-center">Celkem</div>
            </div>
            
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {cartItems.map((item) => {
                const itemTotal = item.price * item.quantity;
                
                return (
                  <div key={item.id} className="p-4 md:p-6 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
                      <div className="col-span-6">
                        <div className="flex items-start gap-4">
                          <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                            <img 
                              src={item.url} 
                              alt={item.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-bold text-gray-800 dark:text-gray-100 line-clamp-2">
                                  {item.name}
                                </h3>
                                <div className="flex items-center gap-2 mt-2">
                                  <span className="px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300">
                                    {item.category}
                                  </span>
                                  <div className="flex items-center">
                                    <span className="text-yellow-500 dark:text-yellow-400 mr-1">★</span>
                                    <span className="text-gray-600 dark:text-gray-400 text-sm">
                                      {item.rating.toFixed(1)}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              
                              <div className="md:hidden text-right">
                                <div className="font-bold text-blue-600 dark:text-blue-400">
                                  {itemTotal} Kč
                                </div>
                                <button
                                  onClick={() => handleRemove(item.id)}
                                  className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 mt-2"
                                  title="Odstranit"
                                >
                                  <FiTrash2 />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="col-span-2 text-center hidden md:block">
                        <div className="font-bold text-gray-800 dark:text-gray-100">
                          {item.price} Kč
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {item.rating} × 25 Kč
                        </div>
                      </div>
                      
                      <div className="col-span-2">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleDecrease(item.id)}
                            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 flex items-center justify-center transition-colors"
                            title="Snížit množství"
                          >
                            <FiMinus className="text-gray-600 dark:text-gray-300" />
                          </button>
                          
                          <span className="w-10 text-center font-bold text-lg text-gray-800 dark:text-gray-100">
                            {item.quantity}
                          </span>
                          
                          <button
                            onClick={() => handleIncrease(item)}
                            className="w-8 h-8 rounded-full bg-blue-100 hover:bg-blue-200 dark:bg-blue-900 dark:hover:bg-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center transition-colors"
                            title="Zvýšit množství"
                          >
                            <FiPlus />
                          </button>
                        </div>
                      </div>
                      
                      <div className="col-span-2 text-center hidden md:block">
                        <div className="font-bold text-blue-600 dark:text-blue-400 text-lg mb-2">
                          {itemTotal} Kč
                        </div>
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => handleRemove(item.id)}
                            className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm flex items-center"
                            title="Odstranit z košíku"
                          >
                            <FiTrash2 className="mr-1" />
                            Odstranit
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6">
            <Link 
              to="/memes"
              className="btn-secondary flex items-center justify-center"
            >
              <FiArrowLeft className="mr-2" />
              Pokračovat v nákupu
            </Link>
            
            <div className="flex gap-3">
              <button
                onClick={handleClearCart}
                className="btn-secondary flex items-center"
                disabled={cartItems.length === 0}
              >
                <FiTrash2 className="mr-2" />
                Vyprázdnit košík
              </button>
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 sticky top-6 border border-gray-100 dark:border-gray-800">
            <h2 className="text-xl font-bold mb-6 pb-4 border-b border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100">
              Souhrn objednávky
            </h2>
            
            <div className="space-y-4 mb-6">
              {cartItems.map(item => {
                const itemTotal = item.price * item.quantity;
                return (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500 dark:text-gray-400">×{item.quantity}</span>
                      <span className="font-medium truncate max-w-[150px] text-gray-700 dark:text-gray-300">
                        {item.name}
                      </span>
                    </div>
                    <div className="font-bold text-gray-800 dark:text-gray-100">
                      {itemTotal} Kč
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="space-y-3 border-t border-gray-200 dark:border-gray-700 pt-4">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Mezisoučet</span>
                <span>{getTotalPrice()} Kč</span>
              </div>
              
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Doprava</span>
                <span className="text-green-600 dark:text-green-400">ZDARMA</span>
              </div>
              
              <div className="flex justify-between text-lg font-bold border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                <span className="text-gray-800 dark:text-gray-100">Celkem</span>
                <span className="text-blue-600 dark:text-blue-400">{getTotalPrice()} Kč</span>
              </div>
            </div>
            
            <button
              onClick={handleCheckout}
              disabled={loading || cartItems.length === 0}
              className="w-full btn-primary flex items-center justify-center py-3 text-lg mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Probíhá platba...
                </>
              ) : (
                <>
                  <FiCreditCard className="mr-2" />
                  Přejít k pokladně
                </>
              )}
            </button>
            
            <div className="text-center mt-4">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                ⚡ Okamžité stažení po platbě
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;