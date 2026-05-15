"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ZoomIn } from "lucide-react";
import { WishlistButton } from "@/components/wishlist-button";
import { GameDetailSkeleton } from "@/components/skeleton-loader";
import { useWishlist } from "@/hooks/use-wishlist";
import games from "@/data/games.json";
import type { Game } from "@/lib/types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

interface LightboxState {
  isOpen: boolean;
  currentIndex: number;
}

export default function GameDetailPage({ params }: PageProps) {
  const router = useRouter();
  const [slug, setSlug] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState>({
    isOpen: false,
    currentIndex: 0,
  });
  const { wishlist, toggleWishlist, isLoaded: wishlistLoaded } = useWishlist();

  useEffect(() => {
    params.then((p) => {
      setSlug(p.slug);
      setIsLoaded(true);
    });
  }, [params]);

  if (!isLoaded || !wishlistLoaded || !slug) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <GameDetailSkeleton />
        </div>
      </div>
    );
  }

  const allGames = games as Game[];
  const game = allGames.find((g) => g.slug === slug);

  if (!game) {
    notFound();
  }

  const isWishlisted = wishlist.includes(game.id);
  const releaseYear = new Date(game.releaseDate).getFullYear();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Lightbox Modal */}
      {lightbox.isOpen && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox({ ...lightbox, isOpen: false })}
        >
          <button
            className="absolute top-4 right-4 text-white hover:bg-white/20 p-2 rounded-full transition-colors"
            onClick={() => setLightbox({ ...lightbox, isOpen: false })}
          >
            <span className="text-2xl">×</span>
          </button>
          <div className="relative w-full max-w-4xl aspect-video">
            <Image
              src={game.screenshots[lightbox.currentIndex]}
              alt={`Screenshot ${lightbox.currentIndex + 1}`}
              fill
              className="object-contain"
            />
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
            {lightbox.currentIndex + 1} / {game.screenshots.length}
          </div>
          {lightbox.currentIndex > 0 && (
            <button
              className="absolute left-4 text-white hover:bg-white/20 p-2 rounded-full transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox({
                  ...lightbox,
                  currentIndex: lightbox.currentIndex - 1,
                });
              }}
            >
              ←
            </button>
          )}
          {lightbox.currentIndex < game.screenshots.length - 1 && (
            <button
              className="absolute right-4 text-white hover:bg-white/20 p-2 rounded-full transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox({
                  ...lightbox,
                  currentIndex: lightbox.currentIndex + 1,
                });
              }}
            >
              →
            </button>
          )}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Cover Image */}
          <div className="md:col-span-1">
            <div className="relative bg-muted rounded-lg overflow-hidden shadow-lg aspect-3/4">
              <Image
                src={game.coverImage}
                alt={game.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-4">
              <WishlistButton
                gameId={game.id}
                gameTitle={game.title}
                isWishlisted={isWishlisted}
                onToggle={toggleWishlist}
                variant="full"
              />
            </div>
          </div>

          {/* Details */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                {game.title}
              </h1>
              <p className="text-lg text-muted-foreground">{game.developer}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-4">
                <p className="text-sm text-muted-foreground">Rating</p>
                <p className="text-2xl font-bold text-primary">
                  ★ {game.rating}
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <p className="text-sm text-muted-foreground">Price</p>
                <p className="text-2xl font-bold">
                  {game.price === 0
                    ? "Free"
                    : `IDR ${(game.price / 1000).toFixed(0)}K`}
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <p className="text-sm text-muted-foreground">Release Date</p>
                <p className="text-lg font-bold">
                  {new Date(game.releaseDate).toLocaleDateString()}
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <p className="text-sm text-muted-foreground">Publisher</p>
                <p className="text-lg font-bold">{game.publisher}</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2">
                Genres
              </h3>
              <div className="flex flex-wrap gap-2">
                {game.genres.map((genre) => (
                  <Badge key={genre} variant="secondary">
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2">
                Platforms
              </h3>
              <div className="flex flex-wrap gap-2">
                {game.platforms.map((platform) => (
                  <Badge key={platform} variant="outline">
                    {platform}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {game.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-card border border-border rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">About</h2>
          <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
            {game.longDescription}
          </p>
        </div>

        {/* Screenshots Gallery */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Screenshots
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {game.screenshots.map((screenshot, index) => (
              <button
                key={index}
                onClick={() =>
                  setLightbox({ isOpen: true, currentIndex: index })
                }
                className="relative bg-muted rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all group aspect-video"
              >
                <Image
                  src={screenshot}
                  alt={`Screenshot ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <ZoomIn className="w-8 h-8 text-white" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
