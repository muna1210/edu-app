"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ChevronUp,
  ChevronDown,
  Clock,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AnswerCardProps {
  answer: {
    id: string;
    content: string;
    author: {
      name: string;
      avatar: string;
      isTeacher: boolean;
      points: number;
    };
    votes: number;
    isAccepted: boolean;
    createdAt: string;
  };
  isQuestionAuthor?: boolean;
  onVote?: (direction: "up" | "down") => void;
  onAccept?: () => void;
}

export function AnswerCard({
  answer,
  isQuestionAuthor,
  onVote,
  onAccept,
}: AnswerCardProps) {
  return (
    <Card
      className={cn(
        "border-border bg-card p-4",
        answer.isAccepted && "border-green-500 bg-green-50/30"
      )}
    >
      <div className="flex gap-4">
        {/* Vote Section */}
        <div className="flex flex-col items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full hover:bg-accent"
            onClick={() => onVote?.("up")}
          >
            <ChevronUp className="h-5 w-5" />
          </Button>
          <span className="text-sm font-semibold">{answer.votes}</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full hover:bg-accent"
            onClick={() => onVote?.("down")}
          >
            <ChevronDown className="h-5 w-5" />
          </Button>
          {answer.isAccepted && (
            <CheckCircle2 className="mt-2 h-6 w-6 text-green-600" />
          )}
        </div>

        {/* Content Section */}
        <div className="flex-1 min-w-0">
          <p className="mb-4 whitespace-pre-wrap text-foreground">
            {answer.content}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
            <div className="flex items-center gap-2">
              <Avatar className="h-7 w-7">
                <AvatarImage
                  src={answer.author.avatar || "/placeholder.svg"}
                  alt={answer.author.name}
                />
                <AvatarFallback className="text-xs">
                  {answer.author.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-medium">
                    {answer.author.name}
                  </span>
                  {answer.author.isTeacher && (
                    <Badge
                      variant="outline"
                      className="h-5 border-amber-500 bg-amber-50 px-1.5 text-amber-700"
                    >
                      <GraduationCap className="mr-0.5 h-3 w-3" />
                      Багш
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  {answer.author.points.toLocaleString()} Оноо
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {answer.createdAt}
              </span>
              {isQuestionAuthor && !answer.isAccepted && (
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1 border-green-500 text-green-700 hover:bg-green-50 bg-transparent"
                  onClick={onAccept}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Зөвшөөрөгдсөн
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
