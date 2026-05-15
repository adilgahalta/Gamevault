import { Header } from '@/components/header'
import { EmptyState } from '@/components/empty-state'

export default function GameNotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <EmptyState
          type="not-found"
          title="Game Not Found"
          description="Sorry, the game you&apos;re looking for doesn&apos;t exist or has been removed."
        />
      </div>
    </div>
  )
}
