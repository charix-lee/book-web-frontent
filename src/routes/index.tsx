import { createFileRoute, Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useState, useEffect } from 'react'
import { mockStats, mockReviews } from '../data/mockData'
import { cn } from '../lib/utils'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const [isDesktop, setIsDesktop] = useState(false)

  // 화면 크기 감지
  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 768)
    }
    
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  // TanStack Query로 데이터 가져오기
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: () => Promise.resolve(mockStats),
    staleTime: 5 * 60 * 1000, // 5분
  })

  const { data: reviews } = useQuery({
    queryKey: ['recent-reviews'],
    queryFn: () => Promise.resolve(
      mockReviews
        .filter(review => review.isPublic)
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        .slice(0, 3)
    ),
    staleTime: 2 * 60 * 1000, // 2분
  })

  if (!stats || !reviews) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-3xl font-bold text-gradient-primary animate-bounce-gentle">📚 로딩중...</div>
      </div>
    )
  }

  return (
    <div className="w-full flex flex-col gap-8">
      <section className="hero-section">
        <div className="text-5xl md:text-6xl lg:text-8xl xl:text-9xl mb-6 lg:mb-10 animate-bounce-gentle">📚</div>
        <h1 className="text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-bold mb-8 lg:mb-12 xl:mb-16 text-gradient-warm leading-tight max-w-6xl mx-auto">
          당신만의 독서 기록을
          <br className="hidden sm:block" />
          시작해보세요
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl xl:text-4xl text-gray-600 mb-12 lg:mb-16 xl:mb-20 max-w-5xl mx-auto leading-relaxed">
          읽은 책을 기록하고, 감상을 나누며, 새로운 책을 발견하는 따뜻한 독서 공간
        </p>
        <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 xl:gap-12 justify-center items-center max-w-4xl mx-auto">
          <Link 
            to="/search"
            className="btn-primary w-full sm:w-auto px-12 lg:px-16 xl:px-20 py-4 lg:py-6 xl:py-8 text-lg lg:text-xl xl:text-2xl font-bold rounded-3xl shadow-warm hover:shadow-strong animate-bounce-gentle transform hover:scale-105 transition-all duration-300"
          >
            🔍 책 검색하기
          </Link>
          <Link 
            to="/library"
            className="btn-secondary w-full sm:w-auto px-12 lg:px-16 xl:px-20 py-4 lg:py-6 xl:py-8 text-lg lg:text-xl xl:text-2xl font-bold rounded-3xl hover:shadow-strong transform hover:scale-105 transition-all duration-300"
          >
            📖 내 서재 보기
          </Link>
        </div>
      </section>

      <section className="w-full bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl p-8 ">
        <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-12 lg:mb-16 xl:mb-20 text-center">
          📊 나의 독서 현황
        </h2>
        <div className="w-full flex gap-[8px]">
          <div className="stats-card group transform hover:scale-105 transition-all duration-300 w-full">
            <div className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-primary-500 mb-4 lg:mb-6 xl:mb-8 group-hover:animate-bounce-gentle">
              {stats.completedBooks}
            </div>
            <div className="text-sm md:text-base lg:text-lg xl:text-xl font-semibold text-gray-700">
              📚 완독한 책
            </div>
          </div>
          <div className="stats-card group transform hover:scale-105 transition-all duration-300 w-full">
            <div className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-blue-500 mb-4 lg:mb-6 xl:mb-8 group-hover:animate-bounce-gentle">
              {stats.currentlyReading}
            </div>
            <div className="text-sm md:text-base lg:text-lg xl:text-xl font-semibold text-gray-700">
              📖 읽는 중
            </div>
          </div>
          <div className="stats-card group transform hover:scale-105 transition-all duration-300 w-full">
            <div className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-amber-500 mb-4 lg:mb-6 xl:mb-8 group-hover:animate-bounce-gentle">
              {stats.wantToRead}
            </div>
            <div className="text-sm md:text-base lg:text-lg xl:text-xl font-semibold text-gray-700">
              🔖 읽고 싶은 책
            </div>
          </div>
          <div className="stats-card group transform hover:scale-105 transition-all duration-300 w-full">
            <div className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-purple-500 mb-4 lg:mb-6 xl:mb-8 group-hover:animate-bounce-gentle">
              {stats.averageRating.toFixed(1)}
            </div>
            <div className="text-sm md:text-base lg:text-lg xl:text-xl font-semibold text-gray-700">
              ⭐ 평균 별점
            </div>
          </div>
        </div>
      </section>

      <section className="text-center bg-white rounded-3xl p-8 lg:p-12 xl:p-20 shadow-lg">
        <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-12 lg:mb-16 xl:mb-20">
          💭 최근 독후감
        </h2>
        <div className="flex flex-col gap-[8px]">
          {reviews.map(review => (
            <div key={review.id} className="review-card group text-left transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="flex justify-between items-center mb-5 lg:mb-6 xl:mb-8">
                <div className="flex items-center gap-3 lg:gap-4">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center shadow-soft">
                    <span className="text-primary-600 font-bold text-lg lg:text-xl xl:text-2xl">
                      {review.userName.charAt(0)}
                    </span>
                  </div>
                  <span className="font-bold text-gray-800 text-lg lg:text-xl xl:text-2xl">
                    {review.userName}
                  </span>
                </div>
                <div className="text-yellow-500 text-xl lg:text-2xl xl:text-3xl group-hover:animate-bounce-gentle">
                  {'⭐'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6 lg:mb-8 xl:mb-10 line-clamp-4 text-base lg:text-lg xl:text-xl">
                {review.content.substring(0, 150)}
                {review.content.length > 150 ? '...' : ''}
              </p>
              <div className="flex justify-between items-center text-sm lg:text-base xl:text-lg pt-4 lg:pt-6 xl:pt-8 border-t border-gray-100">
                <span className="text-accent-500 flex items-center gap-2 font-medium hover:scale-105 transition-transform">
                  ❤️ {review.likes}
                </span>
                <span className="text-gray-500">
                  {review.createdAt.toLocaleDateString('ko-KR')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}