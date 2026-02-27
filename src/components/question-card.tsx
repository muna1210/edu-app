"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  MessageCircle,
  ChevronUp,
  Clock,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface QuestionCardProps {
  question: {
    id: string;
    title: string;
    content: string;
    subject: string;
    subjectColor: string;
    author: {
      name: string;
      avatar: string;
      isTeacher: boolean;
    };
    votes: number;
    answers: number;
    hasAcceptedAnswer: boolean;
    createdAt: string;
  };
  onVote?: () => void;
}

const subjectColors: Record<string, string> = {
  Mathematics: "bg-blue-100 text-blue-700",
  Physics: "bg-indigo-100 text-indigo-700",
  Chemistry: "bg-green-100 text-green-700",
  Biology: "bg-emerald-100 text-emerald-700",
  History: "bg-amber-100 text-amber-700",
  English: "bg-rose-100 text-rose-700",
  Geography: "bg-teal-100 text-teal-700",
  "Computer Science": "bg-slate-100 text-slate-700",
};

export function QuestionCard({ question, onVote }: QuestionCardProps) {
  return (
    <Link href={`/question/${question.id}`}>
      <Card className="group cursor-pointer border-border mb-4 bg-card p-4 transition-all hover:border-foreground/20 hover:shadow-md">
        <div className="flex gap-4">
          {/* Vote Section */}
          <div className="flex flex-col items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full hover:bg-accent"
              onClick={(e) => {
                e.stopPropagation();
                onVote?.();
              }}
            >
              <ChevronUp className="h-5 w-5" />
            </Button>
            <span className="text-sm font-semibold">{question.votes}</span>
          </div>

          {/* Content Section */}
          <div className="flex-1 min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge
                variant="secondary"
                className={cn(
                  "font-medium",
                  subjectColors[question.subject] || "bg-muted text-foreground"
                )}
              >
                {question.subject}
              </Badge>
              {question.hasAcceptedAnswer && (
                <Badge
                  variant="secondary"
                  className="bg-green-100 text-green-700"
                >
                  <CheckCircle2 className="mr-1 h-3 w-3" />
                  Solved
                </Badge>
              )}
            </div>

            <h3 className="mb-1 text-lg font-semibold leading-tight text-foreground group-hover:text-foreground/80">
              {question.title}
            </h3>
            <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
              {question.content}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage
                    src={question.author.avatar || "/placeholder.svg"}
                    alt={question.author.name}
                  />
                  <AvatarFallback className="text-xs">
                    {question.author.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-muted-foreground">
                  {question.author.name}
                </span>
                {question.author.isTeacher && (
                  <Badge
                    variant="outline"
                    className="h-5 border-amber-500 bg-amber-50 px-1.5 text-amber-700"
                  >
                    <GraduationCap className="mr-0.5 h-3 w-3" />
                    Teacher
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MessageCircle className="h-4 w-4" />
                  {question.answers}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {question.createdAt}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
