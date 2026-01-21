import starIcon from '../icons/star.svg';

interface StarRatingProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
}

export const StarRating = ({ rating, size = 'md' }: StarRatingProps) => {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <img
        key={`full-${i}`}
        src={starIcon}
        alt="Star"
        className={sizeClasses[size]}
      />
    );
  }

  if (hasHalfStar && fullStars < 5) {
    stars.push(
      <img
        key="half"
        src={starIcon}
        alt="Half Star"
        className={`${sizeClasses[size]} opacity-50`}
      />
    );
  }

  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars.push(
      <img
        key={`empty-${i}`}
        src={starIcon}
        alt="Empty Star"
        className={`${sizeClasses[size]} opacity-20`}
      />
    );
  }

  return <div className="flex gap-0.5">{stars}</div>;
};
