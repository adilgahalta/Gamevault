'use client'

import { useState, useEffect } from 'react'

const WISHLIST_KEY = 'gamevault-wishlist'

export function useWishlist() {
  const [wishlist, setWishlist] = useState<string[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(WISHLIST_KEY)
    setWishlist(saved ? JSON.parse(saved) : [])
    setIsLoaded(true)
  }, [])

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist))
    }
  }, [wishlist, isLoaded])

  const toggleWishlist = (gameId: string) => {
    setWishlist((prev) =>
      prev.includes(gameId)
        ? prev.filter((id) => id !== gameId)
        : [...prev, gameId]
    )
  }

  const addToWishlist = (gameId: string) => {
    setWishlist((prev) =>
      prev.includes(gameId) ? prev : [...prev, gameId]
    )
  }

  const removeFromWishlist = (gameId: string) => {
    setWishlist((prev) => prev.filter((id) => id !== gameId))
  }

  const isWishlisted = (gameId: string) => wishlist.includes(gameId)

  return {
    wishlist,
    toggleWishlist,
    addToWishlist,
    removeFromWishlist,
    isWishlisted,
    isLoaded,
  }
}
