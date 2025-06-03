
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { UserAvatar } from "@/components/user-avatar";
import type { Review } from "@/types";
import { formatDistanceToNow } from 'date-fns';
import { StarRatingDisplay } from "./star-rating-display";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, MessageCircle } from "lucide-react"; // Added icons

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const { reviewer } = review;

  const getSentimentBadge = () => {
    if (!review.sentiment) return null;
    switch (review.sentiment) {
      case 'positive':
        return <Badge variant="default" className="bg-green-500 hover:bg-green-600 text-white text-xs"><CheckCircle className="h-3 w-3 mr-1" /> Positive</Badge>;
      case 'negative':
        return <Badge variant="destructive" className="text-xs"><AlertTriangle className="h-3 w-3 mr-1" /> Negative</Badge>;
      case 'neutral':
        return <Badge variant="secondary" className="text-xs"><MessageCircle className="h-3 w-3 mr-1" /> Neutral</Badge>;
      default:
        return null;
    }
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3">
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
          <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2">
            {review.sentiment && <div className="mt-1 sm:mt-0">{getSentimentBadge()}</div>}
            <StarRatingDisplay rating={review.rating} size="sm" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{review.comment}</p>
      </CardContent>
    </Card>
  );
}
