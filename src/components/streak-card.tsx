"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface StreakCardProps {
  currentStreak: number;
  longestStreak: number;
  weekActivity: boolean[];
}

const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];

export function StreakCard({
  currentStreak,
  longestStreak,
  weekActivity,
}: StreakCardProps) {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Flame className="h-5 w-5 text-orange-500" />
          Таны идэвх
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-3xl font-bold text-foreground">
              {currentStreak}
            </div>
            <div className="text-sm text-muted-foreground">Өдрийн идэвх</div>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold text-muted-foreground">
              {longestStreak}
            </div>
            <div className="text-xs text-muted-foreground">Урт хугацааны</div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-1">
          {weekActivity.map((active, index) => (
            <div key={index} className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors",
                  active
                    ? "bg-orange-500 text-white"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {active && <Flame className="h-4 w-4" />}
              </div>
              <span className="text-xs text-muted-foreground">
                {dayLabels[index]}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-lg bg-orange-50 p-3 text-sm">
          <Calendar className="h-4 w-4 text-orange-500" />
          <span className="text-orange-700">
            Идэвхээ хадгалахыг хүсвэл асуултанд хариулаарай!
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
