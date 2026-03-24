"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Flame, Trophy, Zap, BookOpen, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";

interface IProps {
  data: any;
}

export function Header({ data }: IProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">StudyHub</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="/"
              className="text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
            >
              Асуулт
            </Link>
            <Link
              href="/subjects"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Хичээл
            </Link>
            <Link
              href="/leaderboard"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Шилдэг оролцогчдын жагсаалт
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              {/* Stats Pills - Hidden on mobile */}
              <div className="hidden items-center gap-2 md:flex">
                <div className="flex items-center gap-1.5 rounded-full bg-accent/50 px-3 py-1.5">
                  <Flame className="h-4 w-4 text-orange-500" />
                  <span className="text-sm font-semibold">{user.streak}</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-accent/50 px-3 py-1.5">
                  <Zap className="h-4 w-4 text-amber-500" />
                  <span className="text-sm font-semibold">
                    {user.points.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-accent/50 px-3 py-1.5">
                  <Trophy className="h-4 w-4 text-amber-600" />
                  <span className="text-sm font-semibold">#{user.rank}</span>
                </div>
              </div>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-9 w-9 rounded-full"
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarImage
                        src={user.avatar || "/placeholder.svg"}
                        alt={user.name}
                      />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <div className="flex items-center gap-2 p-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={user.avatar || "/placeholder.svg"}
                        alt={user.name}
                      />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{user.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {user.points.toLocaleString()} points
                      </span>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>My Questions</DropdownMenuItem>
                  <DropdownMenuItem>My Answers</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-destructive cursor-pointer"
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            /* Sign In / Sign Up Buttons */
            <div className="hidden items-center gap-2 md:flex">
              <Button variant="ghost" asChild>
                <Link href="/login">Нэвтрэх</Link>
              </Button>
              <Button asChild>
                <Link href="/login?mode=signup">Бүртгүүлэх</Link>
              </Button>
            </div>
          )}

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-card px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            <Link
              href="/"
              className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              Questions
            </Link>
            <Link
              href="/subjects"
              className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              Subjects
            </Link>
            <Link
              href="/leaderboard"
              className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              Leaderboard
            </Link>
          </nav>
          {user ? (
            <div className="mt-4 flex items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-full bg-accent/50 px-3 py-1.5">
                <Flame className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-semibold">
                  {user.streak} day streak
                </span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-accent/50 px-3 py-1.5">
                <Zap className="h-4 w-4 text-amber-500" />
                <span className="text-sm font-semibold">
                  {user.points.toLocaleString()} pts
                </span>
              </div>
            </div>
          ) : (
            <div className="mt-4 flex flex-col gap-2">
              <Button
                variant="outline"
                className="w-full bg-transparent"
                asChild
              >
                <Link href="/login">Log in</Link>
              </Button>
              <Button className="w-full" asChild>
                <Link href="/login?mode=signup">Sign up</Link>
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
