"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState } from "react";

interface WishlistButtonProps {
  gameId: string;
  gameTitle: string;
  isWishlisted: boolean;
  onToggle: (gameId: string) => void;
  variant?: "icon" | "full";
}

export function WishlistButton({
  gameId,
  gameTitle,
  isWishlisted,
  onToggle,
  variant = "icon",
}: WishlistButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 600);

    onToggle(gameId);

    if (!isWishlisted) {
      toast.success(`Added to Wishlist`, {
        description: gameTitle,
        duration: 2000,
      });
    } else {
      toast.info(`Removed from Wishlist`, {
        description: gameTitle,
        duration: 2000,
      });
    }
  };

  if (variant === "icon") {
    return (
      <button
        onClick={handleToggle}
        className={`relative bg-background/90 backdrop-blur-sm rounded-full p-2.5 hover:bg-primary hover:text-primary-foreground transition-all duration-200 transform hover:scale-110 ${
          isAnimating ? "scale-125" : "scale-100"
        }`}
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart
          className="w-5 h-5"
          fill={isWishlisted ? "currentColor" : "none"}
          color={isWishlisted ? "currentColor" : "currentColor"}
        />
      </button>
    );
  }

  return (
    <Button
      onClick={handleToggle}
      className={`w-full transition-all duration-300 transform ${
        isAnimating ? "scale-95" : "scale-100"
      } ${
        isWishlisted
          ? "bg-gray-400 hover:bg-primary/90 text-primary-foreground"
          : "bg-gray-400 hover:bg-black/90"
      }`}
    >
      <Heart
        className="w-4 h-4 mr-2"
        fill={isWishlisted ? "currentColor" : "none"}
      />
      {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
    </Button>
  );
}
