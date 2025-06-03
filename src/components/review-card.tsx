import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { UserAvatar } from "@/components/user-avatar";
import type { Review } from "@/types";
import { Star, StarHalf } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';

interface ReviewCardProps {
  review: Review;
}

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  
  return (
    <div className="flex items-center text-amber-400">
      {[...Array(fullStars)].map((_, i) => <Star key={`full-${i}`} className="h-4 w-4 fill-current" />)}
      {halfStar && <StarHalf key="half" className="h-4 w-4 fill-current" />}
      {[...Array(emptyStars)].map((_, i) => <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />)}
    </div>
  );
};

export function ReviewCard({ review }: ReviewCardProps) {
  const { reviewer } = review;

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <UserAvatar user={reviewer} className="h-8 w-8" />
            <div>
              <p className="text-sm font-semibold">{reviewer?.name || 'Anonymous Reviewer'}</p>
              <p className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>
          {renderStars(review.rating)}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{review.comment}</p>
      </CardContent>
    </Card>
  );
}
