import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Heart, AlertCircle } from "lucide-react";

interface EmptyStateProps {
  type: "search" | "wishlist" | "not-found";
  title: string;
  description: string;
}

export function EmptyState({ type, title, description }: EmptyStateProps) {
  const getIcon = () => {
    switch (type) {
      case "search":
        return (
          <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        );
      case "wishlist":
        return (
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        );
      case "not-found":
        return (
          <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex items-center justify-center min-h-400px">
      <div className="text-center space-y-6 max-w-md">
        {getIcon()}
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-foreground">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <div className="flex gap-3 justify-center flex-wrap">
          {type === "search" && (
            <>
              <Link href="/games">
                <Button variant="outline">Clear Filters</Button>
              </Link>
              <Link href="/games">
                <Button>Browse All Games</Button>
              </Link>
            </>
          )}
          {type === "wishlist" && (
            <>
              <Link href="/">
                <Button variant="outline">Go Home</Button>
              </Link>
              <Link href="/games">
                <Button>Start Exploring</Button>
              </Link>
            </>
          )}
          {type === "not-found" && (
            <>
              <Link href="/games">
                <Button variant="outline">Back to Games</Button>
              </Link>
              <Link href="/">
                <Button>Go Home</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
