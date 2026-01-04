interface RatingStarsProps {
  rating: number;
  size?: number;
}

const RatingStars = ({ rating, size = 16 }: RatingStarsProps) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, i) => (
        <span key={`full-${i}`} className="text-yellow-500">★</span>
      ))}
      
      {hasHalfStar && (
        <span className="text-yellow-500">★</span>
      )}
      
      {[...Array(emptyStars)].map((_, i) => (
        <span key={`empty-${i}`} className="text-yellow-300">★</span>
      ))}
      
      <span className="ml-2 text-gray-600 font-medium">
        {rating.toFixed(1)}
      </span>
    </div>
  );
};

export default RatingStars;