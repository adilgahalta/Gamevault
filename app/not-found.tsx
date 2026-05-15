import Link from 'next/link'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-center min-h-[calc(100vh-64px)]">
        <div className="text-center space-y-6">
          <div>
            <h1 className="text-6xl font-bold text-foreground">404</h1>
            <p className="text-2xl font-semibold text-muted-foreground mt-2">Page Not Found</p>
          </div>
          <p className="text-lg text-muted-foreground max-w-md">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or doesn&apos;t exist.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/">
              <Button>Go Home</Button>
            </Link>
            <Link href="/games">
              <Button variant="outline">Browse Games</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
