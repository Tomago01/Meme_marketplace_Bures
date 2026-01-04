export const generateRandomRating = (): number => {
  return Math.floor(Math.random() * 5) + 1;
};

export const calculatePrice = (rating: number): number => {
  return rating * 25;
};