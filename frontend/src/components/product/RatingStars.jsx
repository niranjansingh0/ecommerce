import { Star } from "lucide-react";

export default function RatingStars({ rating = 0, size = 16 }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }, (_, index) => {
        const filled = rating >= index + 1 || rating > index && rating < index + 1;
        return (
          <Star
            key={index}
            size={size}
            className={filled ? "fill-amber-400 text-amber-400" : "text-slate-300"}
          />
        );
      })}
    </div>
  );
}
