"use client";

import React from "react";

import { Header } from "@/components/header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Trophy,
  Medal,
  Crown,
  GraduationCap,
  Flame,
  Zap,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock data
const currentUser = {
  name: "Alex Chen",
  avatar: "/placeholder.svg?height=40&width=40",
  points: 2450,
  streak: 7,
  rank: 12,
};

const leaderboardData = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar: "/placeholder.svg?height=64&width=64",
    points: 8750,
    isTeacher: true,
    rank: 1,
    streak: 45,
    answers: 234,
    acceptedAnswers: 189,
    badge: "Математикийн мастер",
  },
  {
    id: "2",
    name: "Michael Park",
    avatar: "/placeholder.svg?height=64&width=64",
    points: 6320,
    isTeacher: false,
    rank: 2,
    streak: 28,
    answers: 156,
    acceptedAnswers: 98,
    badge: "Үлэг Гүрвэл",
  },
  {
    id: "3",
    name: "Emma Davis",
    avatar: "/placeholder.svg?height=64&width=64",
    points: 5890,
    isTeacher: false,
    rank: 3,
    streak: 21,
    answers: 142,
    acceptedAnswers: 87,
    badge: "Туслагч",
  },
  {
    id: "4",
    name: "Dr. Robert Lee",
    avatar: "/placeholder.svg?height=64&width=64",
    points: 5240,
    isTeacher: true,
    rank: 4,
    streak: 15,
    answers: 189,
    acceptedAnswers: 156,
    badge: "Шинжлэх ухааны мэргэжилтэн",
  },
  {
    id: "5",
    name: "Lisa Wang",
    avatar: "/placeholder.svg?height=64&width=64",
    points: 4890,
    isTeacher: false,
    rank: 5,
    streak: 12,
    answers: 98,
    acceptedAnswers: 67,
    badge: "Дэгдээхэй",
  },
  {
    id: "6",
    name: "James Chen",
    avatar: "/placeholder.svg?height=64&width=64",
    points: 4520,
    isTeacher: false,
    rank: 6,
    streak: 9,
    answers: 87,
    acceptedAnswers: 54,
    badge: "Дэгдээхэй",
  },
  {
    id: "7",
    name: "Ms. Rachel Green",
    avatar: "/placeholder.svg?height=64&width=64",
    points: 4100,
    isTeacher: true,
    rank: 7,
    streak: 18,
    answers: 145,
    acceptedAnswers: 112,
    badge: "",
  },
  {
    id: "8",
    name: "David Kim",
    avatar: "/placeholder.svg?height=64&width=64",
    points: 3850,
    isTeacher: false,
    rank: 8,
    streak: 7,
    answers: 76,
    acceptedAnswers: 45,
    badge: "Суралцагч",
  },
  {
    id: "9",
    name: "Sophie Miller",
    avatar: "/placeholder.svg?height=64&width=64",
    points: 3420,
    isTeacher: false,
    rank: 9,
    streak: 5,
    answers: 65,
    acceptedAnswers: 38,
    badge: "Суралцагч",
  },
  {
    id: "10",
    name: "Tom Wilson",
    avatar: "/placeholder.svg?height=64&width=64",
    points: 3100,
    isTeacher: false,
    rank: 10,
    streak: 4,
    answers: 58,
    acceptedAnswers: 32,
    badge: "Суралцагч",
  },
];

const rankIcons: Record<number, React.ReactNode> = {
  1: <Crown className="h-6 w-6 text-amber-500" />,
  2: <Medal className="h-6 w-6 text-slate-400" />,
  3: <Medal className="h-6 w-6 text-amber-600" />,
};

const rankBgColors: Record<number, string> = {
  1: "bg-gradient-to-r from-amber-50 to-yellow-50 border-amber-200",
  2: "bg-gradient-to-r from-slate-50 to-gray-50 border-slate-200",
  3: "bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200",
};

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header data={currentUser} />

      <main className="mx-auto max-w-5xl px-4 py-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold">Шилдэг оролцогчид</h1>
          <p className="text-muted-foreground">
            Оюутнуудад суралцах, хөгжихөд тусалж буй шилдэг оролцогчид
          </p>
        </div>

        {/* Top 3 Podium */}
        <div className="mb-8 grid grid-cols-3 gap-4">
          {/* 2nd Place */}
          <div className="mt-8 flex flex-col items-center">
            <Card
              className={cn("w-full border-2 p-4 text-center", rankBgColors[2])}
            >
              <div className="mb-3 flex justify-center">
                <Avatar className="h-16 w-16 border-4 border-slate-300">
                  <AvatarImage
                    src={leaderboardData[1].avatar || "/placeholder.svg"}
                    alt={leaderboardData[1].name}
                  />
                  <AvatarFallback>
                    {leaderboardData[1].name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </div>
              <Medal className="mx-auto mb-2 h-8 w-8 text-slate-400" />
              <h3 className="font-semibold">{leaderboardData[1].name}</h3>
              <p className="text-lg font-bold text-foreground">
                {leaderboardData[1].points.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Оноо</p>
            </Card>
          </div>

          {/* 1st Place */}
          <div className="flex flex-col items-center">
            <Card
              className={cn("w-full border-2 p-6 text-center", rankBgColors[1])}
            >
              <div className="mb-3 flex justify-center">
                <Avatar className="h-20 w-20 border-4 border-amber-400">
                  <AvatarImage
                    src={leaderboardData[0].avatar || "/placeholder.svg"}
                    alt={leaderboardData[0].name}
                  />
                  <AvatarFallback>
                    {leaderboardData[0].name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </div>
              <Crown className="mx-auto mb-2 h-10 w-10 text-amber-500" />
              <div className="mb-1 flex items-center justify-center gap-1">
                <h3 className="font-semibold">{leaderboardData[0].name}</h3>
                {leaderboardData[0].isTeacher && (
                  <GraduationCap className="h-4 w-4 text-amber-600" />
                )}
              </div>
              <p className="text-2xl font-bold text-foreground">
                {leaderboardData[0].points.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Оноо</p>
              <Badge className="mt-2 bg-amber-500 text-white">
                {leaderboardData[0].badge}
              </Badge>
            </Card>
          </div>

          {/* 3rd Place */}
          <div className="mt-12 flex flex-col items-center">
            <Card
              className={cn("w-full border-2 p-4 text-center", rankBgColors[3])}
            >
              <div className="mb-3 flex justify-center">
                <Avatar className="h-14 w-14 border-4 border-amber-600">
                  <AvatarImage
                    src={leaderboardData[2].avatar || "/placeholder.svg"}
                    alt={leaderboardData[2].name}
                  />
                  <AvatarFallback>
                    {leaderboardData[2].name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </div>
              <Medal className="mx-auto mb-2 h-7 w-7 text-amber-600" />
              <h3 className="font-semibold">{leaderboardData[2].name}</h3>
              <p className="text-lg font-bold text-foreground">
                {leaderboardData[2].points.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Оноо</p>
            </Card>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-4 w-full justify-start">
            <TabsTrigger value="all">Бүх цаг үеийн</TabsTrigger>
            <TabsTrigger value="weekly">Энэ долоо хоног</TabsTrigger>
            <TabsTrigger value="monthly">Энэ сар</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-3">
            {leaderboardData.map((user, index) => (
              <Card
                key={user.id}
                className={cn(
                  "border-border p-4 transition-colors hover:bg-muted/50",
                  index < 3 && "border-l-4",
                  index === 0 && "border-l-amber-500",
                  index === 1 && "border-l-slate-400",
                  index === 2 && "border-l-amber-600"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                    {rankIcons[user.rank] || (
                      <span className="text-lg font-bold text-muted-foreground">
                        #{user.rank}
                      </span>
                    )}
                  </div>
                  <Avatar className="h-12 w-12 shrink-0">
                    <AvatarImage
                      src={user.avatar || "/placeholder.svg"}
                      alt={user.name}
                    />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{user.name}</span>
                      {user.isTeacher && (
                        <Badge
                          variant="outline"
                          className="h-5 border-amber-500 bg-amber-50 px-1.5 text-amber-700"
                        >
                          <GraduationCap className="mr-0.5 h-3 w-3" />
                          Багш
                        </Badge>
                      )}
                      <Badge variant="secondary" className="text-xs">
                        {user.badge}
                      </Badge>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Flame className="h-4 w-4 text-orange-500" />
                        {user.streak} өдрийн идэвх
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="h-4 w-4" />
                        {user.answers} хариулт
                      </span>
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        {user.acceptedAnswers} зөв хариулт
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-xl font-bold">
                      <Zap className="h-5 w-5 text-amber-500" />
                      {user.points.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">Оноо</div>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="weekly">
            <Card className="p-8 text-center">
              <Trophy className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">
                Долоо хоног бүрийн 1дэхь өдөр шинэчлэгдэх
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="monthly">
            <Card className="p-8 text-center">
              <Trophy className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">
                Сар бүрийн 1нд шинэчлэгдэх
              </p>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
