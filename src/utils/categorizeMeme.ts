export const categorizeMeme = (memeName: string): string => {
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