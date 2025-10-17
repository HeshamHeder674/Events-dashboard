'use client'

import { useFavoritesStore } from '@/lib/store/useFavoritesStore'
import Button from '@/components/ui/Button'
import { Calendar, Heart, FileText, Activity, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

interface NavbarProps {
  title?: string
  icon?: React.ReactNode
  showBackButton?: boolean
  currentPage?: 'home' | 'favorites' | 'docs' | 'health'
}

export default function Navbar({ title, icon, showBackButton = false, currentPage = 'home' }: NavbarProps) {
  const favoritesCount = useFavoritesStore(state => state.favorites.length)

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            {showBackButton && (
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft size={18} className="mr-2" />
                  Back
                </Button>
              </Link>
            )}
            <div className="flex items-center gap-2">
              {icon || <Calendar className="text-blue-600" size={32} />}
              <h1 className="text-2xl font-bold text-gray-900">
                {title || 'Event Dashboard'}
              </h1>
            </div>
          </div>

          {/* Navigation */}
          {!showBackButton && (
            <nav className="flex items-center gap-4">
              <Link href="/favorites">
                <Button 
                  variant={currentPage === 'favorites' ? 'primary' : 'ghost'} 
                  size="sm" 
                  className="relative"
                >
                  <Heart size={18} className="mr-2" />
                  Favorites
                  {favoritesCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-md">
                      {favoritesCount > 99 ? '99+' : favoritesCount}
                    </span>
                  )}
                </Button>
              </Link>
              <Link href="/docs">
                <Button 
                  variant={currentPage === 'docs' ? 'primary' : 'ghost'} 
                  size="sm"
                >
                  <FileText size={18} className="mr-2" />
                  Docs
                </Button>
              </Link>
              <Link href="/health">
                <Button 
                  variant={currentPage === 'health' ? 'primary' : 'ghost'} 
                  size="sm"
                >
                  <Activity size={18} className="mr-2" />
                  Health
                </Button>
              </Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
