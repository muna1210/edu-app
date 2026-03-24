"use client";

import { Header } from "@/components/header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calculator,
  Atom,
  FlaskConical,
  Leaf,
  BookText,
  PenTool,
  Globe2,
  Code2,
  ArrowRight,
  MessageCircle,
  Users,
} from "lucide-react";
import Link from "next/link";

// Mock data
const currentUser = {
  name: "Alex Chen",
  avatar: "/placeholder.svg?height=40&width=40",
  points: 2450,
  streak: 7,
  rank: 12,
};

const subjects = [
  {
    id: "math",
    name: "Математик",
    description: "Алгебр, математик анализ, геометр, статистик болон бусад",
    icon: Calculator,
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-700",
    questions: 245,
    activeUsers: 89,
    topics: ["Алгебр", "Математик анализ", "Геометр", "Статистик"],
  },
  {
    id: "physics",
    name: "Физик",
    description: "Механик, термодинамик, цахилгаан соронзон, оптик",
    icon: Atom,
    color: "bg-indigo-500",
    bgColor: "bg-indigo-50",
    textColor: "text-indigo-700",
    questions: 187,
    activeUsers: 67,
    topics: ["Механик", "Термодинамик", "Долгион", "Оптик"],
  },
  {
    id: "chemistry",
    name: "Хими",
    description: "Органик, органик бус, физик хими болон биохими",
    icon: FlaskConical,
    color: "bg-green-500",
    bgColor: "bg-green-50",
    textColor: "text-green-700",
    questions: 156,
    activeUsers: 54,
    topics: ["Органик хими", "Органик бус хими", "Физик хими", "Биохими"],
  },
  {
    id: "biology",
    name: "Биологи",
    description: "Эсийн биологи, генетик, экологи, хүний анатоми",
    icon: Leaf,
    color: "bg-emerald-500",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-700",
    questions: 134,
    activeUsers: 48,
    topics: ["Эс", "Генетик", "Экологи", "Анатоми"],
  },
  {
    id: "history",
    name: "Түүх,",
    description: "Дэлхийн түүх, соёл иргэншил, дайн, нийгмийн хөдөлгөөнүүд",
    icon: BookText,
    color: "bg-amber-500",
    bgColor: "bg-amber-50",
    textColor: "text-amber-700",
    questions: 98,
    activeUsers: 35,
    topics: ["Эртний түүх", "Дундад зууны түүх", "Орчин үеийн түүх", "Дайнууд"],
  },
  {
    id: "english",
    name: "Англи хэл",
    description: "Дүрэм, Уран зохиол, Бичих ур чадвар, Тунгаан унших чадвар",
    icon: PenTool,
    color: "bg-rose-500",
    bgColor: "bg-rose-50",
    textColor: "text-rose-700",
    questions: 112,
    activeUsers: 42,
    topics: ["Дүрэм", "Уран зохиол", "Бичих ур чадвар", "Эссэ бичих"],
  },
  {
    id: "geography",
    name: "Газар зүй",
    description: "Физик газар зүй, Цаг уур, Картографи",
    icon: Globe2,
    color: "bg-teal-500",
    bgColor: "bg-teal-50",
    textColor: "text-teal-700",
    questions: 67,
    activeUsers: 28,
    topics: ["Газар зүй", "Цаг уур", "Газрын зураг"],
  },
  {
    id: "cs",
    name: "Мэдээлэл зүй",
    description: "Програмчлал, алгоритм, өгөгдлийн бүтэц, вэб хөгжүүлэл",
    icon: Code2,
    color: "bg-slate-500",
    bgColor: "bg-slate-50",
    textColor: "text-slate-700",
    questions: 178,
    activeUsers: 72,
    topics: ["Програмчлал", "Алгоритм", "Вэб хөгжүүлэлт", "Өгөгдлийн сан"],
  },
];

export default function SubjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header data={currentUser} />

      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold">Хичээлийн сэдвүүд</h1>
          <p className="text-muted-foreground">
            Хичээлийн сэдвээр ангилсан асуулт, хариултуудыг эндээс үзэж болно
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {subjects.map((subject) => {
            const Icon = subject.icon;
            return (
              <Link key={subject.id} href={`/?subject=${subject.id}`}>
                <Card className="group h-full border-border bg-card p-5 transition-all hover:border-foreground/20 hover:shadow-lg">
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${subject.color}`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <h3 className="mb-1 text-lg font-semibold group-hover:text-foreground/80">
                    {subject.name}
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                    {subject.description}
                  </p>

                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {subject.topics.map((topic) => (
                      <Badge
                        key={topic}
                        variant="secondary"
                        className={`${subject.bgColor} ${subject.textColor} text-xs`}
                      >
                        {topic}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MessageCircle className="h-4 w-4" />
                        {subject.questions}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {subject.activeUsers}
                      </span>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
