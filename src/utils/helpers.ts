export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout>;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const formatPrice = (price: number): string => {
  return `${price} Kč`;
};

export const getCartItemTotal = (item: { price: number; quantity: number }): number => {
  return item.price * item.quantity;
};