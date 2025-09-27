
"use client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { UserAvatar } from "@/components/user-avatar";
import type { Review, Sentiment } from "@/types";
import { formatDistanceToNow } from 'date-fns';
import { StarRatingDisplay } from "./star-rating-display";
import { getInitials } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { Smile, Frown, Meh } from 'lucide-react';
import { analyzeSentiment } from "@/ai/flows/analyze-sentiment-flow";
import { useEffect, useState } from "react";
import { Skeleton } from "./ui/skeleton";

interface ReviewCardProps {
  review: Review;
}

const sentimentMap: Record<Sentiment, { icon: React.ElementType, label: string, color: string }> = {
    positive: { icon: Smile, label: 'Positive', color: 'text-success-foreground' },
    negative: { icon: Frown, label: 'Negative', color: 'text-destructive' },
    neutral: { icon: Meh, label: 'Neutral', color: 'text-muted-foreground' }
};

export function ReviewCard({ review }: ReviewCardProps) {
  const { reviewer } = review;
  const reviewerInitials = getInitials(reviewer?.name);
  const [sentiment, setSentiment] = useState<Sentiment | undefined>(review.sentiment);
  const [loadingSentiment, setLoadingSentiment] = useState(!review.sentiment);

  useEffect(() => {
    async function fetchSentiment() {
      if (!review.sentiment && review.comment) {
        try {
          const result = await analyzeSentiment({ text: review.comment });
          setSentiment(result.sentiment);
        } catch (error) {
          console.error("Failed to analyze sentiment", error);
          // Set to neutral as a fallback
          setSentiment('neutral');
        } finally {
            setLoadingSentiment(false);
        }
      }
    }
    fetchSentiment();
  }, [review.comment, review.sentiment]);

  const SentimentIndicator = sentiment ? sentimentMap[sentiment] : null;

  return (
    <Card className="bg-card/60">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center space-x-3">
            <UserAvatar user={reviewer} initials={reviewerInitials} />
            <div>
              <p className="text-sm font-semibold">{reviewer?.name || 'Anonymous Reviewer'}</p>
              <p className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <StarRatingDisplay rating={review.rating} />
            {loadingSentiment && <Skeleton className="h-5 w-20 rounded-full" />}
            {SentimentIndicator && (
                <Badge variant={sentiment === 'positive' ? 'success' : sentiment === 'negative' ? 'destructive' : 'secondary'}>
                    <SentimentIndicator.icon className="h-3.5 w-3.5 mr-1" />
                    {SentimentIndicator.label}
                </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground italic">"{review.comment}"</p>
      </CardContent>
    </Card>
  );
}
