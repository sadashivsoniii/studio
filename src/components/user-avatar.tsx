"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@/types";

interface UserAvatarProps {
  user?: Pick<User, 'name' | 'avatarUrl' | 'dataAiHint'>; // Allow partial user for flexibility
  className?: string;
}

export function UserAvatar({ user, className }: UserAvatarProps) {
  const getInitials = (name?: string) => {
    if (!name) return 'N A';
    const names = name.split(' ');
    if (names.length === 1) return names[0][0]?.toUpperCase() || 'N';
    return (names[0][0]?.toUpperCase() || 'N') + (names[names.length - 1][0]?.toUpperCase() || 'A');
  }

  return (
    <Avatar className={className}>
      <AvatarImage 
        src={user?.avatarUrl} 
        alt={user?.name || 'User Avatar'} 
        data-ai-hint={user?.dataAiHint || "profile person"}
      />
      <AvatarFallback>{getInitials(user?.name)}</AvatarFallback>
    </Avatar>
  );
}
