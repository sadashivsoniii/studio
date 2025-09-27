
"use client";

import { Star, StarHalf } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingDisplayProps {
  rating: number;
  totalStars?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  showText?: boolean;
}

export function StarRatingDisplay({
  rating,
  totalStars = 5,
  size = "md",
  className,
  showText = false,
}: StarRatingDisplayProps) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.25 && rating % 1 < 0.75;
  const GtHalfStar = rating % 1 >= 0.75;
  
  let displayFullStars = fullStars;
  if (GtHalfStar) {
    displayFullStars +=1;
  }
  const displayHalfStar = halfStar;

  const emptyStars = totalStars - displayFullStars - (displayHalfStar ? 1 : 0);

  const starSizeClass =
    size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5";

  return (
    <div className={cn("flex items-center gap-0", className)}>
      <div className="flex items-center text-yellow-400">
        {[...Array(displayFullStars)].map((_, i) => (
          <Star key={`full-${i}`} className={cn(starSizeClass, "fill-current")} />
        ))}
        {displayHalfStar && (
          <StarHalf key="half" className={cn(starSizeClass, "fill-current")} />
        )}
        {[...Array(emptyStars > 0 ? emptyStars : 0)].map((_, i) => (
          <Star key={`empty-${i}`} className={cn(starSizeClass, "text-gray-300 fill-gray-300/50")} />
        ))}
      </div>
      {showText && <span className="ml-2 text-xs text-muted-foreground">({rating.toFixed(1)})</span>}
    </div>
  );
}
