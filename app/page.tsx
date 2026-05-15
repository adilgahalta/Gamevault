"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { GameCard } from "@/components/game-card";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/hooks/use-wishlist";
import games from "@/data/games.json";
import type { Game } from "@/lib/types";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { wishlist, toggleWishlist, isLoaded: wishlistLoaded } = useWishlist();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const featured = games.filter((g) => (g as Game).featured) as Game[];
  const allGames = games as Game[];

  if (!isLoaded || !wishlistLoaded) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
          <div className="animate-pulse">
            <div className="h-12 w-12 bg-muted rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Featured Banner Carousel */}
      <section className="bg-linear-to-b from-muted/50 to-background py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {featured.length > 0 && (
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <div className="relative bg-muted aspect-video md:aspect-16/6 group">
                <Image
                  src={featured[0].coverImage}
                  alt={featured[0].title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-r from-background via-background/50 to-transparent flex items-end p-6 md:p-8">
                  <div className="text-white-foreground space-y-4 max-w-2xl">
                    <h1 className="text-3xl md:text-5xl font-bold">
                      {featured[0].title}
                    </h1>
                    <p className="text-base md:text-lg text-white-foreground">
                      {featured[0].description}
                    </p>
                    <div className="flex gap-3 flex-wrap">
                      {featured[0].genres.map((genre) => (
                        <span
                          key={genre}
                          className="bg-primary/80 text-primary-foreground px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3 pt-2">
                      <Link href={`/games/${featured[0].slug}`}>
                        <Button className="bg-primary hover:bg-primary/90">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Secondary Featured Games */}
      {featured.length > 1 && (
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featured.slice(1, 4).map((game) => (
                <div key={game.id} className="group cursor-pointer">
                  <Link href={`/games/${game.slug}`}>
                    <div className="relative overflow-hidden rounded-lg aspect-video md:aspect-16/10 bg-muted shadow-md hover:shadow-lg transition-all">
                      <Image
                        src={game.coverImage}
                        alt={game.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-background to-transparent flex items-end p-4">
                        <div className="text-white-foreground">
                          <h3 className="font-bold text-lg line-clamp-2">
                            {game.title}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1">
                            Rating: ★ {game.rating}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Games Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Browse All Games
              </h2>
              <p className="text-muted-foreground mt-2">
                Discover {allGames.length}+ games in our catalog
              </p>
            </div>
            <Link href="/games">
              <Button variant="outline">View All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allGames.slice(0, 8).map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isWishlisted={wishlist.includes(game.id)}
                onWishlistToggle={toggleWishlist}
              />
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <Link href="/games">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Explore More Games
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
