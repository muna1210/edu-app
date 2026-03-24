"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/header";
import { AnswerCard } from "@/components/answer-card";
import { LeaderboardSidebar } from "@/components/leaderboard-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  ChevronUp,
  ChevronDown,
  ArrowLeft,
  Clock,
  CheckCircle2,
  GraduationCap,
  Zap,
  Send,
} from "lucide-react";

// Mock data
const currentUser = {
  name: "Alex Chen",
  avatar: "/placeholder.svg?height=40&width=40",
  points: 2450,
  streak: 7,
  rank: 12,
};

const leaderboardUsers = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar: "/placeholder.svg?height=40&width=40",
    points: 8750,
    isTeacher: true,
    rank: 1,
  },
  {
    id: "2",
    name: "Michael Park",
    avatar: "/placeholder.svg?height=40&width=40",
    points: 6320,
    isTeacher: false,
    rank: 2,
  },
  {
    id: "3",
    name: "Emma Davis",
    avatar: "/placeholder.svg?height=40&width=40",
    points: 5890,
    isTeacher: false,
    rank: 3,
  },
  {
    id: "4",
    name: "Dr. Robert Lee",
    avatar: "/placeholder.svg?height=40&width=40",
    points: 5240,
    isTeacher: true,
    rank: 4,
  },
  {
    id: "5",
    name: "Lisa Wang",
    avatar: "/placeholder.svg?height=40&width=40",
    points: 4890,
    isTeacher: false,
    rank: 5,
  },
];

const questionData = {
  id: "1",
  title: "How do I solve this quadratic equation: x² + 5x + 6 = 0?",
  content: `I'm trying to factor this quadratic equation but I keep getting stuck. I understand that I need to find two numbers that:
1. Multiply together to give 6 (the constant term)
2. Add together to give 5 (the coefficient of x)

I've tried a few combinations but I'm not sure if I'm doing it right. Can someone walk me through the factoring process step by step?

Also, are there other methods besides factoring that I could use to solve this? I've heard about the quadratic formula but I'm not sure when to use it.`,
  subject: "Mathematics",
  author: {
    name: "Jamie Wilson",
    avatar: "/placeholder.svg?height=40&width=40",
    isTeacher: false,
    points: 890,
  },
  votes: 24,
  createdAt: "2 hours ago",
  hasAcceptedAnswer: true,
};

const answers = [
  {
    id: "1",
    content: `Great question! Let me walk you through the factoring process step by step.

For x² + 5x + 6 = 0, you need to find two numbers that:
• Multiply to 6
• Add to 5

The numbers are 2 and 3 because:
• 2 × 3 = 6 ✓
• 2 + 3 = 5 ✓

So we can factor it as:
(x + 2)(x + 3) = 0

Setting each factor equal to zero:
• x + 2 = 0 → x = -2
• x + 3 = 0 → x = -3

The solutions are x = -2 and x = -3.

As for the quadratic formula (x = (-b ± √(b²-4ac)) / 2a), use it when:
1. The equation doesn't factor easily
2. You want to check your factoring
3. The coefficients are complicated`,
    author: {
      name: "Dr. Sarah Miller",
      avatar: "/placeholder.svg?height=40&width=40",
      isTeacher: true,
      points: 8750,
    },
    votes: 45,
    isAccepted: true,
    createdAt: "1 hour ago",
  },
  {
    id: "2",
    content: `Adding to Dr. Miller's answer, here's a quick tip I use:

When factoring x² + bx + c, I list out factor pairs of c and check which adds to b:

Factor pairs of 6:
• 1 and 6 → sum = 7 ✗
• 2 and 3 → sum = 5 ✓

This method helps me organize my thinking, especially for larger numbers.`,
    author: {
      name: "Michael Park",
      avatar: "/placeholder.svg?height=40&width=40",
      isTeacher: false,
      points: 6320,
    },
    votes: 18,
    isAccepted: false,
    createdAt: "45 min ago",
  },
  {
    id: "3",
    content: `You can also verify your answer by plugging the solutions back in:

For x = -2:
(-2)² + 5(-2) + 6 = 4 - 10 + 6 = 0 ✓

For x = -3:
(-3)² + 5(-3) + 6 = 9 - 15 + 6 = 0 ✓

Always good practice to check your work!`,
    author: {
      name: "Emma Davis",
      avatar: "/placeholder.svg?height=40&width=40",
      isTeacher: false,
      points: 5890,
    },
    votes: 12,
    isAccepted: false,
    createdAt: "30 min ago",
  },
];

export default function QuestionPage() {
  const [answerContent, setAnswerContent] = useState("");

  const handleSubmitAnswer = () => {
    console.log("Submitting answer:", answerContent);
    setAnswerContent("");
  };

  return (
    <div className="min-h-screen flex flex-col gap-4 bg-background">
      <Header data={currentUser} />

      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Main Content */}
          <div className="space-y-6">
            {/* Back Button */}
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Questions
            </Link>

            {/* Question */}
            <Card className="border-border bg-card p-6">
              <div className="flex gap-4">
                {/* Vote Section */}
                <div className="flex flex-col items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 rounded-full hover:bg-accent"
                  >
                    <ChevronUp className="h-6 w-6" />
                  </Button>
                  <span className="text-lg font-bold">
                    {questionData.votes}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 rounded-full hover:bg-accent"
                  >
                    <ChevronDown className="h-6 w-6" />
                  </Button>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="bg-blue-100 text-blue-700"
                    >
                      {questionData.subject}
                    </Badge>
                    {questionData.hasAcceptedAnswer && (
                      <Badge
                        variant="secondary"
                        className="bg-green-100 text-green-700"
                      >
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        Solved
                      </Badge>
                    )}
                  </div>

                  <h1 className="mb-4 text-2xl font-bold">
                    {questionData.title}
                  </h1>

                  <div className="prose prose-sm mb-6 max-w-none whitespace-pre-wrap text-foreground">
                    {questionData.content}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={questionData.author.avatar || "/placeholder.svg"}
                          alt={questionData.author.name}
                        />
                        <AvatarFallback>
                          {questionData.author.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-medium">
                            {questionData.author.name}
                          </span>
                          {questionData.author.isTeacher && (
                            <Badge
                              variant="outline"
                              className="h-5 border-amber-500 bg-amber-50 px-1.5 text-amber-700"
                            >
                              <GraduationCap className="mr-0.5 h-3 w-3" />
                              Teacher
                            </Badge>
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {questionData.author.points.toLocaleString()} Oноо
                        </span>
                      </div>
                    </div>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      Asked {questionData.createdAt}
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Answers Section */}
            <div>
              <h2 className="mb-4 text-lg font-semibold">
                {answers.length} Answers
              </h2>
              <div className="space-y-4">
                {answers.map((answer) => (
                  <AnswerCard
                    key={answer.id}
                    answer={answer}
                    isQuestionAuthor={false}
                    onVote={(dir) => console.log("Voted", dir, answer.id)}
                    onAccept={() => console.log("Accept", answer.id)}
                  />
                ))}
              </div>
            </div>

            {/* Add Answer */}
            <Card className="border-border bg-card p-6">
              <h3 className="mb-4 text-lg font-semibold">Танй хариулт</h3>
              <Textarea
                placeholder="Write your answer here... Be detailed and helpful!"
                className="mb-4 min-h-[150px]"
                value={answerContent}
                onChange={(e) => setAnswerContent(e.target.value)}
              />
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Zap className="h-4 w-4 text-amber-500" />
                  <span>Хариулснаар 10 оноо, зөв бол 25 оноо авна!</span>
                </div>
                <Button
                  className="gap-2"
                  onClick={handleSubmitAnswer}
                  disabled={!answerContent.trim()}
                >
                  <Send className="h-4 w-4" />
                  Хариулт оруулах
                </Button>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <LeaderboardSidebar users={leaderboardUsers} />
          </aside>
        </div>
      </main>
    </div>
  );
}
