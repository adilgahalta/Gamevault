"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div>
              <Image
                src="/game.png"
                alt="GameVault Logo"
                width={32}
                height={32}
                className="rounded-lg"
              />
            </div>
            <span className="text-xl text-foreground">GameVault</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/games"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Explore Games
            </Link>
            <Link
              href="/wishlist"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Heart className="w-4 h-4" />
              Wishlist
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="md:hidden">
              <Link href="/wishlist">
                <Button variant="ghost" size="icon" className="relative">
                  <Heart className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
