"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { WishlistButton } from "@/components/wishlist-button";
import type { Game } from "@/lib/types";

interface GameCardProps {
  game: Game;
  isWishlisted: boolean;
  onWishlistToggle: (gameId: string) => void;
}

export function GameCard({
  game,
  isWishlisted,
  onWishlistToggle,
}: GameCardProps) {
  return (
    <Link href={`/games/${game.slug}`} className="group">
      <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col border border-border">
        <div className="relative overflow-hidden bg-muted aspect-3/4">
          <Image
            src={game.coverImage}
            alt={game.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3 z-10">
            <WishlistButton
              gameId={game.id}
              gameTitle={game.title}
              isWishlisted={isWishlisted}
              onToggle={onWishlistToggle}
              variant="icon"
            />
          </div>
        </div>

        <div className="flex-1 p-4 flex flex-col gap-3">
          <div>
            <h3 className="font-bold text-base group-hover:text-primary transition-colors line-clamp-2">
              {game.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {game.developer}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-1 flex-wrap">
              {game.genres.slice(0, 2).map((genre) => (
                <Badge key={genre} variant="secondary" className="text-xs">
                  {genre}
                </Badge>
              ))}
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
              ★ {game.rating.toFixed(1)}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <span className="text-sm font-semibold text-foreground">
              {game.price === 0
                ? "Free"
                : `IDR ${(game.price / 1000).toFixed(0)}K`}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
