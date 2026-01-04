export const categories = [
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

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    animals: 'bg-green-100 text-green-800 border-green-200',
    celebrities: 'bg-purple-100 text-purple-800 border-purple-200',
    gaming: 'bg-blue-100 text-blue-800 border-blue-200',
    school: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    funny: 'bg-pink-100 text-pink-800 border-pink-200',
    movies: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    tv: 'bg-red-100 text-red-800 border-red-200',
    sports: 'bg-orange-100 text-orange-800 border-orange-200',
    technology: 'bg-teal-100 text-teal-800 border-teal-200',
    random: 'bg-gray-100 text-gray-800 border-gray-200'
  };
  return colors[category] || colors.random;
};