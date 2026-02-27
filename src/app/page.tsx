"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { QuestionCard } from "@/components/question-card";
import { LeaderboardSidebar } from "@/components/leaderboard-sidebar";
import { StreakCard } from "@/components/streak-card";
import { SubjectsFilter } from "@/components/subjects-filter";
import { AskQuestionModal } from "@/components/ask-question-modal";
import { PointsBreakdown } from "@/components/points-breakdown";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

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

const questions = [
  {
    id: "1",
    title: "How do I solve this quadratic equation: x² + 5x + 6 = 0?",
    content:
      "I'm trying to factor it but I keep getting stuck. I know the answer should have two solutions but I can't figure out which numbers multiply to 6 and add to 5.",
    subject: "Mathematics",
    subjectColor: "blue",
    author: {
      name: "Jamie Wilson",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: false,
    },
    votes: 24,
    answers: 5,
    hasAcceptedAnswer: true,
    createdAt: "2 hours ago",
  },
  {
    id: "2",
    title: "What's the difference between mitosis and meiosis?",
    content:
      "I understand that both are types of cell division but I'm confused about when each one occurs and what makes them different. Can someone explain in simple terms?",
    subject: "Biology",
    subjectColor: "green",
    author: {
      name: "Taylor Brown",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: false,
    },
    votes: 18,
    answers: 3,
    hasAcceptedAnswer: false,
    createdAt: "4 hours ago",
  },
  {
    id: "3",
    title: "Can someone explain Newton's Third Law with real-world examples?",
    content:
      "I get that every action has an equal and opposite reaction, but I'm having trouble visualizing this in everyday situations. What are some good examples?",
    subject: "Physics",
    subjectColor: "indigo",
    author: {
      name: "Dr. Sarah Miller",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: true,
    },
    votes: 42,
    answers: 8,
    hasAcceptedAnswer: true,
    createdAt: "6 hours ago",
  },
  {
    id: "4",
    title: "What were the main causes of World War I?",
    content:
      "I have an essay due next week and I need to understand the political and social factors that led to WWI. What were the key triggers?",
    subject: "History",
    subjectColor: "amber",
    author: {
      name: "Chris Anderson",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: false,
    },
    votes: 15,
    answers: 4,
    hasAcceptedAnswer: true,
    createdAt: "8 hours ago",
  },
  {
    id: "5",
    title: "How do I balance this chemical equation: Fe + O₂ → Fe₂O₃?",
    content:
      "I've been trying to balance this equation for my homework but I can't get the numbers right. What's the step-by-step process?",
    subject: "Chemistry",
    subjectColor: "green",
    author: {
      name: "Morgan Lee",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: false,
    },
    votes: 21,
    answers: 6,
    hasAcceptedAnswer: true,
    createdAt: "12 hours ago",
  },
  {
    id: "6",
    title: "What's the difference between 'affect' and 'effect'?",
    content:
      "I always mix these two up when writing essays. Can someone give me a clear explanation and some examples of when to use each one?",
    subject: "English",
    subjectColor: "rose",
    author: {
      name: "Jordan Martinez",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: false,
    },
    votes: 31,
    answers: 7,
    hasAcceptedAnswer: true,
    createdAt: "1 day ago",
  },
  {
    id: "7",
    title: "How do I implement a binary search algorithm in Python?",
    content:
      "I understand the concept of binary search but I'm struggling with the implementation. Can someone show me the code with comments explaining each step?",
    subject: "Computer Science",
    subjectColor: "slate",
    author: {
      name: "Riley Kim",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: false,
    },
    votes: 28,
    answers: 5,
    hasAcceptedAnswer: false,
    createdAt: "1 day ago",
  },
];

export default function HomePage() {
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("latest");
  const { user } = useAuth();
  const currentUser = user || { streak: 0, points: 0 };

  const filteredQuestions = questions.filter((q) => {
    const matchesSubject =
      selectedSubject === "all" ||
      q.subject.toLowerCase().includes(selectedSubject.replace("-", " "));
    const matchesSearch =
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header data={undefined} />

      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Main Content */}
          <div className="space-y-6">
            {/* Search and Ask */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search questions..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <AskQuestionModal />
            </div>

            {/* Subject Filters */}
            <SubjectsFilter
              selected={selectedSubject}
              onSelect={setSelectedSubject}
            />

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                <TabsTrigger value="latest">Latest</TabsTrigger>
                <TabsTrigger value="popular">Popular</TabsTrigger>
                <TabsTrigger value="unanswered">Unanswered</TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Questions List */}
            <div className="space-y-4">
              {filteredQuestions.length > 0 ? (
                filteredQuestions.map((question) => (
                  <QuestionCard
                    key={question.id}
                    question={question}
                    onVote={() => console.log("Voted for", question.id)}
                  />
                ))
              ) : (
                <div className="rounded-lg border border-border bg-card p-8 text-center">
                  <p className="text-muted-foreground">
                    No questions found. Try adjusting your filters or search
                    query.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <StreakCard
              currentStreak={currentUser.streak}
              longestStreak={14}
              weekActivity={[true, true, true, true, true, true, true]}
            />

            <PointsBreakdown
              totalPoints={currentUser.points}
              questionsAsked={12}
              answersGiven={85}
              acceptedAnswers={32}
              upvotesReceived={156}
              nextRankPoints={3000}
              currentRank="Scholar"
              nextRank="Expert"
            />

            <LeaderboardSidebar users={leaderboardUsers} />
          </aside>
        </div>
      </main>
    </div>
  );
}
