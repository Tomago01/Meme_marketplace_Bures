import { createContext, useContext, useState, useEffect } from 'react';

// Definice typů
interface Meme {
  id: string;
  name: string;
  url: string;
  width: number;
  height: number;
  rating: number;
  category: string;
  price: number;
  box_count?: number;
}

interface CartItem extends Meme {
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addItem: (meme: Meme) => void;
  removeItem: (id: string) => void;
  decreaseCount: (id: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getCartCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('memeCart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('memeCart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addItem = (meme: Meme) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === meme.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === meme.id
            ? { 
                ...item, 
                quantity: item.quantity + 1,
                price: meme.rating * 25
              }
            : item
        );
      } else {
        return [...prevItems, { 
          ...meme,
          box_count: meme.box_count || 2,
          quantity: 1,
          price: meme.rating * 25
        }];
      }
    });
  };

  const removeItem = (id: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const decreaseCount = (id: string) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === id);
      
      if (!existingItem) return prevItems;
      
      if (existingItem.quantity === 1) {
        // Pokud je množství 1, odstraníme celou položku
        return prevItems.filter(item => item.id !== id);
      } else {
        // Jinak snížíme množství
        return prevItems.map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalPrice = (): number => {
    return cartItems.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  };

  const getCartCount = (): number => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const value: CartContextType = {
    cartItems,
    addItem,
    removeItem,
    decreaseCount,
    clearCart,
    getTotalPrice,
    getCartCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;