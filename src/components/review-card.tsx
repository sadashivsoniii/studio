
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { UserAvatar } from "@/components/user-avatar";
import type { Review } from "@/types";
import { formatDistanceToNow } from 'date-fns';
import { StarRatingDisplay } from "./star-rating-display";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const { reviewer } = review;

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="flex items-center space-x-3">
            <UserAvatar user={reviewer} className="h-8 w-8" />
            <div>
              <p className="text-sm font-semibold">{reviewer?.name || 'Anonymous Reviewer'}</p>
              <p className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>
          <StarRatingDisplay rating={review.rating} size="sm" />
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{review.comment}</p>
      </CardContent>
    </Card>
  );
}
