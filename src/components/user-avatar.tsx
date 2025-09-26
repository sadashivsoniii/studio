
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@/types";

interface UserAvatarProps {
  user?: Pick<User, 'name' | 'avatarUrl' | 'dataAiHint'>; // Allow partial user for flexibility
  className?: string;
  initials?: string; // Accept pre-calculated initials
}

export function UserAvatar({ user, className, initials = 'NA' }: UserAvatarProps) {

  return (
    <Avatar className={className}>
      <AvatarImage
        src={user?.avatarUrl}
        alt={user?.name || 'User Avatar'}
        data-ai-hint={user?.dataAiHint || "profile person"}
      />
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}

    