"use client";

import { useState, useEffect, useMemo } from "react";
import { Header } from "@/components/header";
import { GameCard } from "@/components/game-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useWishlist } from "@/hooks/use-wishlist";
import { EmptyState } from "@/components/empty-state";
import {
  GamesGridSkeleton,
  FiltersSkeleton,
} from "@/components/skeleton-loader";
import games from "@/data/games.json";
import type { Game } from "@/lib/types";

export default function GamesPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const { wishlist, toggleWishlist, isLoaded: wishlistLoaded } = useWishlist();
  const allGames = games as Game[];

  // Get unique values for filters
  const allGenres = [...new Set(allGames.flatMap((g) => g.genres))].sort();
  const allPlatforms = [
    ...new Set(allGames.flatMap((g) => g.platforms)),
  ].sort();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Filter games
  const filteredGames = useMemo(() => {
    let result = [...allGames];

    // Search filter
    if (search.trim()) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (g) =>
          g.title.toLowerCase().includes(searchLower) ||
          g.developer.toLowerCase().includes(searchLower) ||
          g.description.toLowerCase().includes(searchLower)
      );
    }

    // Genre filter
    if (selectedGenres.length > 0) {
      result = result.filter((g) =>
        selectedGenres.some((genre) => g.genres.includes(genre))
      );
    }

    // Platform filter
    if (selectedPlatforms.length > 0) {
      result = result.filter((g) =>
        selectedPlatforms.some((platform) => g.platforms.includes(platform))
      );
    }

    return result;
  }, [search, selectedGenres, selectedPlatforms, allGames]);

  if (!isLoaded || !wishlistLoaded) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <div className="h-8 bg-muted rounded w-32 mb-2 animate-pulse" />
            <div className="h-4 bg-muted rounded w-48 animate-pulse" />
          </div>
          <FiltersSkeleton />
          <div className="mt-8">
            <GamesGridSkeleton count={8} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">
          Game Catalog
        </h1>
        <p className="text-muted-foreground mb-8">
          {filteredGames.length} {filteredGames.length === 1 ? "game" : "games"}{" "}
          found
        </p>

        {/* Filters Section */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8 space-y-6">
          {/* Search Bar */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Search Games
            </label>
            <Input
              placeholder="Search by title, developer, or description..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Genre Filter */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                Genres
              </label>
              <div className="flex flex-wrap gap-2">
                {allGenres.map((genre) => (
                  <Badge
                    key={genre}
                    variant={
                      selectedGenres.includes(genre) ? "default" : "outline"
                    }
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedGenres((prev) =>
                        prev.includes(genre)
                          ? prev.filter((g) => g !== genre)
                          : [...prev, genre]
                      );
                      setCurrentPage(1);
                    }}
                  >
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Platform Filter */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                Platforms
              </label>
              <div className="flex flex-wrap gap-2">
                {allPlatforms.map((platform) => (
                  <Badge
                    key={platform}
                    variant={
                      selectedPlatforms.includes(platform)
                        ? "default"
                        : "outline"
                    }
                    className="cursor-pointer text-xs"
                    onClick={() => {
                      setSelectedPlatforms((prev) =>
                        prev.includes(platform)
                          ? prev.filter((p) => p !== platform)
                          : [...prev, platform]
                      );
                      setCurrentPage(1);
                    }}
                  >
                    {platform}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Clear Filters Button */}
          {(search ||
            selectedGenres.length > 0 ||
            selectedPlatforms.length > 0) && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearch("");
                setSelectedGenres([]);
                setSelectedPlatforms([]);
                setCurrentPage(1);
              }}
            >
              Clear All Filters
            </Button>
          )}
        </div>

        {/* Games Grid */}
        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {filteredGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isWishlisted={wishlist.includes(game.id)}
                onWishlistToggle={toggleWishlist}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            type="search"
            title="No games found"
            description="Try adjusting your search or filters to find more games."
          />
        )}
      </div>
    </div>
  );
}
