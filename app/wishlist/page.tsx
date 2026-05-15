"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { GameCard } from "@/components/game-card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/empty-state";
import { GamesGridSkeleton } from "@/components/skeleton-loader";
import { useWishlist } from "@/hooks/use-wishlist";
import Link from "next/link";
import games from "@/data/games.json";
import type { Game } from "@/lib/types";

export default function WishlistPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { wishlist, toggleWishlist, isLoaded: wishlistLoaded } = useWishlist();
  const allGames = games as Game[];

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const wishlistGames = allGames.filter((g) => wishlist.includes(g.id));
  const totalPrice = wishlistGames.reduce((sum, g) => sum + g.price, 0);

  if (!isLoaded || !wishlistLoaded) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-2">
              <div className="h-10 bg-muted rounded w-48 animate-pulse" />
              <div className="h-5 bg-muted rounded w-64 animate-pulse" />
            </div>
            <div className="text-right space-y-2">
              <div className="h-4 bg-muted rounded w-24 animate-pulse" />
              <div className="h-8 bg-muted rounded w-32 animate-pulse" />
            </div>
          </div>
          <GamesGridSkeleton count={8} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground">My Wishlist</h1>
            <p className="text-muted-foreground mt-2">
              {wishlistGames.length}{" "}
              {wishlistGames.length === 1 ? "game" : "games"} in your wishlist
            </p>
          </div>
          {wishlistGames.length > 0 && (
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Total Value</p>
              <p className="text-2xl font-bold text-primary">
                {totalPrice === 0
                  ? "All Free"
                  : `IDR ${(totalPrice / 1000).toFixed(0)}K`}
              </p>
            </div>
          )}
        </div>

        {wishlistGames.length > 0 ? (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {wishlistGames.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  isWishlisted={true}
                  onWishlistToggle={toggleWishlist}
                />
              ))}
            </div>
          </div>
        ) : (
          <EmptyState
            type="wishlist"
            title="Your wishlist is empty"
            description="Start adding games to your wishlist to keep track of titles you're interested in."
          />
        )}
      </div>
    </div>
  );
}
