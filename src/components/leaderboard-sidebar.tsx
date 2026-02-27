"use client";

import React from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Medal, Crown, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  points: number;
  isTeacher: boolean;
  rank: number;
}

interface LeaderboardSidebarProps {
  users: LeaderboardUser[];
}

const rankIcons: Record<number, React.ReactNode> = {
  1: <Crown className="h-5 w-5 text-amber-500" />,
  2: <Medal className="h-5 w-5 text-slate-400" />,
  3: <Medal className="h-5 w-5 text-amber-600" />,
};

export function LeaderboardSidebar({ users }: LeaderboardSidebarProps) {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Trophy className="h-5 w-5 text-amber-500" />
          Top Contributors
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {users.map((user, index) => (
          <div
            key={user.id}
            className={cn(
              "flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted",
              index === 0 && "bg-amber-50/50"
            )}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center">
              {rankIcons[user.rank] || (
                <span className="text-sm font-semibold text-muted-foreground">
                  #{user.rank}
                </span>
              )}
            </div>
            <Avatar className="h-9 w-9 shrink-0">
              <AvatarImage
                src={user.avatar || "/placeholder.svg"}
                alt={user.name}
              />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-sm font-medium">
                  {user.name}
                </span>
                {user.isTeacher && (
                  <GraduationCap className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {user.points.toLocaleString()} points
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
