const API_URL = 'https://api.imgflip.com/get_memes';

// Kategorizace memů
const categorizeMeme = (memeName: string): string => {
  const name = memeName.toLowerCase();
  
  const categoryKeywords: Record<string, string[]> = {
    animals: ['cat', 'dog', 'bird', 'animal', 'pet', 'monkey', 'bear', 'lion', 'tiger', 'elephant', 'doge', 'panda'],
    celebrities: ['elon', 'trump', 'biden', 'celebrity', 'actor', 'actress', 'star', 'famous', 'kanye', 'kim', 'kardashian'],
    gaming: ['game', 'gaming', 'player', 'controller', 'console', 'nintendo', 'playstation', 'xbox', 'fortnite'],
    school: ['school', 'student', 'teacher', 'class', 'homework', 'exam', 'test', 'college', 'university'],
    funny: ['funny', 'lol', 'joke', 'humor', 'hilarious', 'comedy', 'laugh', 'haha', 'meme', 'dank'],
    movies: ['movie', 'film', 'cinema', 'hollywood', 'marvel', 'disney', 'star wars', 'harry potter'],
    tv: ['tv', 'series', 'show', 'netflix', 'hbo', 'episode', 'season', 'television'],
    sports: ['sport', 'football', 'soccer', 'basketball', 'tennis', 'olympics', 'champion'],
    technology: ['tech', 'computer', 'phone', 'iphone', 'android', 'software', 'hardware'],
    random: []
  };
  
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    for (const keyword of keywords) {
      if (name.includes(keyword)) {
        return category;
      }
    }
  }
  
  const categories = Object.keys(categoryKeywords);
  return categories[Math.floor(Math.random() * categories.length)];
};

// STABILNÍ rating 1-5 (celá čísla)
const getStableRating = (id: string, name: string): number => {
  // Vytvoříme "hash" z ID nebo názvu pro deterministický rating
  const combinedString = id + name;
  
  let hash = 0;
  for (let i = 0; i < combinedString.length; i++) {
    hash = combinedString.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // Normalizace na 1-5 (pouze celá čísla)
  const rating = Math.abs(hash) % 5 + 1;
  
  // Zajistíme, aby některé memy měly 5 hvězdiček
  // Třetina memů bude mít 5 hvězdiček pro rozmanitost
  const shouldBeFive = Math.abs(hash) % 3 === 0;
  return shouldBeFive ? 5 : rating;
};

// Mapa pro uložení ratingů
let ratingCache: Record<string, number> = {};

const enhanceMemes = (memes: any[]) => {
  return memes.map((meme: any) => {
    if (!ratingCache[meme.id]) {
      ratingCache[meme.id] = getStableRating(meme.id, meme.name);
    }
    
    const rating = ratingCache[meme.id];
    const category = categorizeMeme(meme.name);
    const price = rating * 25;
    
    return {
      ...meme,
      rating: rating,
      category: category,
      price: price
    };
  });
};

export const fetchMemes = async () => {
  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.success) {
      const enhancedMemes = enhanceMemes(data.data.memes);
      return {
        success: true,
        data: enhancedMemes,
        total: enhancedMemes.length
      };
    } else {
      throw new Error('Nepodařilo se načíst memy z API');
    }
  } catch (error: any) {
    console.error('API Error:', error);
    return {
      success: false,
      error: error.message,
      data: []
    };
  }
};

export const filterMemesByCategory = (memes: any[], category: string) => {
  if (!category || category === 'all') return memes;
  return memes.filter((meme: any) => meme.category === category);
};

export const searchMemes = (memes: any[], searchTerm: string) => {
  if (!searchTerm.trim()) return memes;
  const term = searchTerm.toLowerCase();
  return memes.filter((meme: any) => 
    meme.name.toLowerCase().includes(term)
  );
};

export const sortMemes = (memes: any[], sortBy: string) => {
  const memesCopy = [...memes];
  
  switch (sortBy) {
    case 'name-asc':
      return memesCopy.sort((a: any, b: any) => a.name.localeCompare(b.name));
    
    case 'name-desc':
      return memesCopy.sort((a: any, b: any) => b.name.localeCompare(a.name));
    
    case 'rating-desc':
      return memesCopy.sort((a: any, b: any) => b.rating - a.rating);
    
    case 'size-desc':
      return memesCopy.sort((a: any, b: any) => (b.width * b.height) - (a.width * a.height));
    
    case 'size-asc':
      return memesCopy.sort((a: any, b: any) => (a.width * a.height) - (b.width * b.height));
    
    default:
      return memesCopy;
  }
};

export const getMemeRating = (id: string, name: string): number => {
  if (!ratingCache[id]) {
    ratingCache[id] = getStableRating(id, name);
  }
  return ratingCache[id];
};

export const getMemePrice = (id: string, name: string): number => {
  const rating = getMemeRating(id, name);
  return rating * 25;
};

// Funkce pro získání náhodného top meme (rating 5)
export const getRandomTopMeme = (memes: any[]): any | null => {
  const topMemes = memes.filter(meme => meme.rating === 5);
  if (topMemes.length === 0) return null;
  
  // Náhodný výběr z top memů
  const randomIndex = Math.floor(Math.random() * topMemes.length);
  return topMemes[randomIndex];
};
