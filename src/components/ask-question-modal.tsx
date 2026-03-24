"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Zap } from "lucide-react";

const subjects = [
  "Математик",
  "Физик",
  "Хими",
  "Биолог",
  "Түүх",
  "Англи хэл",
  "Газар зүй",
  "Мэдээлэл зүй",
];

export function AskQuestionModal() {


  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [subject, setSubject] = useState("");

  const handleSubmit = () => {
    // Handle question submission
    console.log({ title, content, subject });
    setOpen(false);
    setTitle("");
    setContent("");
    setSubject("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Асуулт Асуух
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-xl">Асуулт Асуух</DialogTitle>
          <DialogDescription>
            Багш нар болон хамт суралцагчдаас тусламж аваарай. Асуултаа тодорхой бичиж, холбогдох бүх мэдээллийг оруулна уу.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="subject">Хичээл</Label>
            <Select value={subject} onValueChange={setSubject}>
              <SelectTrigger>
                <SelectValue placeholder="Select a subject" />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="title">Асуултын нэр</Label>
            <Input
              id="title"
              placeholder="Жишээ нь: Квадрат тэгшитгэлийг хэрхэн бодох вэ?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="content">Тайлбар</Label>
            <Textarea
              id="content"
              placeholder="Асуудлынхаа талаар илүү их мэдээлэл өгч, өмнө нь хийсэн оролдлого болон ойлгоход хүндрэлтэй байгаа хэсгээ тодорхой дурдана уу."
              className="min-h-[150px]"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter className="flex-col gap-3 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Zap className="h-4 w-4 text-amber-500" />
            <span>Асуулт асууснаар 5 оноо авах боломжтой.</span>
          </div>
          <Button onClick={handleSubmit} disabled={!title || !subject}>
          Асуулт нийтлэх
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
