"use client";

import React from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Calculator,
  Atom,
  FlaskConical,
  Leaf,
  BookText,
  PenTool,
  Globe2,
  Code2,
} from "lucide-react";

interface Subject {
  id: string;
  name: string;
  icon: React.ReactNode;
  count: number;
}

const subjects: Subject[] = [
  { id: "all", name: "All", icon: null, count: 156 },
  {
    id: "math",
    name: "Mathematics",
    icon: <Calculator className="h-3.5 w-3.5" />,
    count: 45,
  },
  {
    id: "physics",
    name: "Physics",
    icon: <Atom className="h-3.5 w-3.5" />,
    count: 32,
  },
  {
    id: "chemistry",
    name: "Chemistry",
    icon: <FlaskConical className="h-3.5 w-3.5" />,
    count: 28,
  },
  {
    id: "biology",
    name: "Biology",
    icon: <Leaf className="h-3.5 w-3.5" />,
    count: 21,
  },
  {
    id: "history",
    name: "History",
    icon: <BookText className="h-3.5 w-3.5" />,
    count: 15,
  },
  {
    id: "english",
    name: "English",
    icon: <PenTool className="h-3.5 w-3.5" />,
    count: 12,
  },
  {
    id: "geography",
    name: "Geography",
    icon: <Globe2 className="h-3.5 w-3.5" />,
    count: 8,
  },
  {
    id: "cs",
    name: "Computer Science",
    icon: <Code2 className="h-3.5 w-3.5" />,
    count: 19,
  },
];

interface SubjectsFilterProps {
  selected: string;
  onSelect: (id: string) => void;
}

export function SubjectsFilter({ selected, onSelect }: SubjectsFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {subjects.map((subject) => (
        <button
          key={subject.id}
          onClick={() => onSelect(subject.id)}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
            selected === subject.id
              ? "bg-foreground text-background"
              : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
          )}
        >
          {subject.icon}
          {subject.name}
          <Badge
            variant="secondary"
            className={cn(
              "ml-1 h-5 min-w-5 px-1.5",
              selected === subject.id
                ? "bg-background/20 text-background"
                : "bg-background text-muted-foreground"
            )}
          >
            {subject.count}
          </Badge>
        </button>
      ))}
    </div>
  );
}
