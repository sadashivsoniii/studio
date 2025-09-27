
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { UserAvatar } from "@/components/user-avatar";
import type { Review } from "@/types";
import { formatDistanceToNow } from 'date-fns';
import { StarRatingDisplay } from "./star-rating-display";
import { getInitials } from "@/lib/utils";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const { reviewer } = review;
  const reviewerInitials = getInitials(reviewer?.name);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <UserAvatar user={reviewer} initials={reviewerInitials} />
            <div>
              <p className="text-sm font-semibold">{reviewer?.name || 'Anonymous Reviewer'}</p>
              <p className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>
          <StarRatingDisplay rating={review.rating} />
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{review.comment}</p>
      </CardContent>
    </Card>
  );
}
