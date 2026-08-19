import { Star } from 'lucide-react';

export function StarRating({ rating, className = '' }: { rating: number; className?: string }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i <= rating ? 'fill-amber-400 text-amber-400' : 'fill-steel-200 text-steel-200'
          }`}
        />
      ))}
    </div>
  );
}
