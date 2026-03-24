"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Zap,
  MessageCircle,
  CheckCircle2,
  ThumbsUp,
  Award,
} from "lucide-react";

interface PointsBreakdownProps {
  totalPoints: number;
  questionsAsked: number;
  answersGiven: number;
  acceptedAnswers: number;
  upvotesReceived: number;
  nextRankPoints: number;
  currentRank: string;
  nextRank: string;
}

export function PointsBreakdown({
  totalPoints,
  questionsAsked,
  answersGiven,
  acceptedAnswers,
  upvotesReceived,
  nextRankPoints,
  currentRank,
  nextRank,
}: PointsBreakdownProps) {
  const progress = (totalPoints / nextRankPoints) * 100;
  const pointsToNext = nextRankPoints - totalPoints;

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Zap className="h-5 w-5 text-amber-500" />
          Таны оноо
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-4xl font-bold text-foreground">
            {totalPoints.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground">Нийт оноо</div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 font-medium">
              <Award className="h-4 w-4 text-amber-500" />
              {currentRank}
            </span>
            <span className="text-muted-foreground">{nextRank}</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="text-center text-xs text-muted-foreground">
            {pointsToNext.toLocaleString()} Хүрэхэд үлдсэн оноо {nextRank}
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
            <span className="flex items-center gap-2 text-sm">
              <MessageCircle className="h-4 w-4 text-blue-500" />
              Асуусан асуултууд
            </span>
            <span className="text-sm font-medium">
              {questionsAsked} × 5 = {questionsAsked * 5}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
            <span className="flex items-center gap-2 text-sm">
              <MessageCircle className="h-4 w-4 text-green-500" />
              Өгсөн хариултууд
            </span>
            <span className="text-sm font-medium">
              {answersGiven} × 10 = {answersGiven * 10}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
            <span className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Зөв хариулт
            </span>
            <span className="text-sm font-medium">
              {acceptedAnswers} × 25 = {acceptedAnswers * 25}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
            <span className="flex items-center gap-2 text-sm">
              <ThumbsUp className="h-4 w-4 text-amber-500" />
              Авсан эерэг санал
            </span>
            <span className="text-sm font-medium">
              {upvotesReceived} × 2 = {upvotesReceived * 2}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
