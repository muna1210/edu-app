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
    name: "Mathematics",
    description: "Algebra, calculus, geometry, statistics and more",
    icon: Calculator,
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-700",
    questions: 245,
    activeUsers: 89,
    topics: ["Algebra", "Calculus", "Geometry", "Statistics"],
  },
  {
    id: "physics",
    name: "Physics",
    description: "Mechanics, thermodynamics, electromagnetism, optics",
    icon: Atom,
    color: "bg-indigo-500",
    bgColor: "bg-indigo-50",
    textColor: "text-indigo-700",
    questions: 187,
    activeUsers: 67,
    topics: ["Mechanics", "Thermodynamics", "Waves", "Optics"],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    description: "Organic, inorganic, physical chemistry and biochemistry",
    icon: FlaskConical,
    color: "bg-green-500",
    bgColor: "bg-green-50",
    textColor: "text-green-700",
    questions: 156,
    activeUsers: 54,
    topics: ["Organic", "Inorganic", "Physical", "Biochem"],
  },
  {
    id: "biology",
    name: "Biology",
    description: "Cell biology, genetics, ecology, human anatomy",
    icon: Leaf,
    color: "bg-emerald-500",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-700",
    questions: 134,
    activeUsers: 48,
    topics: ["Cells", "Genetics", "Ecology", "Anatomy"],
  },
  {
    id: "history",
    name: "History",
    description: "World history, civilizations, wars, and social movements",
    icon: BookText,
    color: "bg-amber-500",
    bgColor: "bg-amber-50",
    textColor: "text-amber-700",
    questions: 98,
    activeUsers: 35,
    topics: ["Ancient", "Medieval", "Modern", "Wars"],
  },
  {
    id: "english",
    name: "English",
    description: "Grammar, literature, writing, and reading comprehension",
    icon: PenTool,
    color: "bg-rose-500",
    bgColor: "bg-rose-50",
    textColor: "text-rose-700",
    questions: 112,
    activeUsers: 42,
    topics: ["Grammar", "Literature", "Writing", "Essays"],
  },
  {
    id: "geography",
    name: "Geography",
    description: "Physical geography, human geography, and cartography",
    icon: Globe2,
    color: "bg-teal-500",
    bgColor: "bg-teal-50",
    textColor: "text-teal-700",
    questions: 67,
    activeUsers: 28,
    topics: ["Physical", "Human", "Climate", "Maps"],
  },
  {
    id: "cs",
    name: "Computer Science",
    description: "Programming, algorithms, data structures, and web dev",
    icon: Code2,
    color: "bg-slate-500",
    bgColor: "bg-slate-50",
    textColor: "text-slate-700",
    questions: 178,
    activeUsers: 72,
    topics: ["Programming", "Algorithms", "Web Dev", "Databases"],
  },
];

export default function SubjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header data={currentUser} />

      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold">Browse Subjects</h1>
          <p className="text-muted-foreground">
            Find questions and answers organized by school subjects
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
