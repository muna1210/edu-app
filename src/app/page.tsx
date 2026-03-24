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
    title: "Энэ квадрат тэгшитгэлийг яаж бодох вэ: x² + 5x + 6 = 0?",
    content:
      "Би үүнийг задлах гэж оролдож байгаа ч гацаж байна. Хоёр шийд гарах ёстойг мэднэ, гэхдээ 6-г үржүүлж, 5-ыг нэмдэг тоог олж чадахгүй байна.",
    subject: "Математик",
    subjectColor: "blue",
    author: {
      name: "Jamie Wilson",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: false,
    },
    votes: 24,
    answers: 5,
    hasAcceptedAnswer: true,
    createdAt: "2 цагийн өмнө",
  },
  {
    id: "2",
    title: "Митоз ба мейозын ялгаа юу вэ?",
    content:
      "Би эдгээр нь хоёр төрлийн эсийн хуваагдал гэдгийг мэднэ, гэхдээ аль нь хэзээ явагддаг болон юугаараа өөр болохыг ойлгохгүй байна. Хэн нэгэн энгийнээр тайлбарлаж өгч болох уу?",
    subject: "Биолог",
    subjectColor: "green",
    author: {
      name: "Taylor Brown",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: false,
    },
    votes: 18,
    answers: 3,
    hasAcceptedAnswer: false,
    createdAt: "4 цагийн өмнө",
  },
  {
    id: "3",
    title: "Ньютонгийн гуравдугаар хууль буюу “үйлдэл ба эсэргүүцэл” хуулийг жишээтэйгээр энгийнээр тайлбарлаж өгч болох уу?",
    content:
      "Би бүх үйлдэлд тэнцүү ба эсрэг үйлдэл үүсдэг гэдгийг ойлгож байна, гэхдээ үүнийг өдөр тутмын амьдралд хэрхэн илэрдэгийг төсөөлж чадахгүй байна. Аль жишээнүүдийг тайлбарлахад тохиромжтой вэ?",
    subject: "Физик",
    subjectColor: "indigo",
    author: {
      name: "Dr. Sarah Miller",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: true,
    },
    votes: 42,
    answers: 8,
    hasAcceptedAnswer: true,
    createdAt: "6 цагийн өмнө",
  },
  {
    id: "4",
    title: "Нэгдүгээр дайны гол шалтгаанууд юу байсан бэ?",
    content:
      "Надад дараа долоо хоногт эссэ өгөх учраас WWI-д хүргэсэн улс төр, нийгмийн хүчин зүйлсийг ойлгох хэрэгтэй байна. Үүнд гол өдөөгч хүчин зүйлс юу байсан бэ?",
    subject: "Түүх",
    subjectColor: "amber",
    author: {
      name: "Chris Anderson",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: false,
    },
    votes: 15,
    answers: 4,
    hasAcceptedAnswer: true,
    createdAt: "8 цагийн өмнө",
  },
  {
    id: "5",
    title: "Энэ химийн тэгшлэлийг хэрхэн тэнцвэржүүлэх вэ: Fe + O₂ → Fe₂O₃?",
    content:
      "Гэрийн даалгавраа хийх гэж энэ тэгшлэлийг тэнцвэржүүлэх гэж оролдож байгаа ч тоонуудыг зөв тааруулж чадахгүй байна. Алхам бүрийг тайлбарласан процессийг үзүүлж өгч болох уу?",
    subject: "Хими",
    subjectColor: "green",
    author: {
      name: "Morgan Lee",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: false,
    },
    votes: 21,
    answers: 6,
    hasAcceptedAnswer: true,
    createdAt: "12 цагийн өмнө",
  },
  {
    id: "6",
    title: "“Affect” ба “Effect” үгийн ялгаа юу вэ?",
    content:
      "Би эдгээрийг эссэ бичихдээ үргэлж андуурдаг. Аль үгийг хэзээ ашиглах ёстойг тодорхой тайлбарлаж, жишээ үзүүлж өгч болох уу?",
    subject: "Англи Хэл",
    subjectColor: "rose",
    author: {
      name: "Jordan Martinez",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: false,
    },
    votes: 31,
    answers: 7,
    hasAcceptedAnswer: true,
    createdAt: "1 өдрийн өмнө",
  },
  {
    id: "7",
    title: "Python-д бинар хайлтын алгоритмыг хэрхэн хэрэгжүүлэх вэ?",
    content:
      "Бинар хайлтын ойлголтыг би ойлгож байна, гэхдээ үүнийг кодоор хэрэгжүүлэхэд хүндрэлтэй байна. Хэн нэгэн алхам бүрийг тайлбарласан кодыг үзүүлж өгөх үү?",
    subject: "Мэдээлэл зүй",
    subjectColor: "slate",
    author: {
      name: "Riley Kim",
      avatar: "/placeholder.svg?height=32&width=32",
      isTeacher: false,
    },
    votes: 28,
    answers: 5,
    hasAcceptedAnswer: false,
    createdAt: "1 өдрийн өмнө",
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
                  placeholder="Асуулт хайх..."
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
                <TabsTrigger value="latest">Сүүлд нэмэгдсэн</TabsTrigger>
                <TabsTrigger value="popular">Түгээмэл</TabsTrigger>
                <TabsTrigger value="unanswered">Хариулaaгүй</TabsTrigger>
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
                    Асуулт олдсонгүй, хайлтаа өөрчилж үзнэ үү.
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
              currentRank="Дэгдээхэй"
              nextRank="Үлэг Гүрвэл"
            />

            <LeaderboardSidebar users={leaderboardUsers} />
          </aside>
        </div>
      </main>
    </div>
  );
}
