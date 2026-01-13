import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { mockReviews, mockBooks, currentUser } from '../../data/mockData'

export const Route = createFileRoute('/feed')({
  component: FeedPage,
})

function FeedPage() {
  const [filter, setFilter] = useState<'all' | 'popular' | 'recent'>('recent')
  const [likedReviews, setLikedReviews] = useState<string[]>([])

  const queryClient = useQueryClient()

  // 피드 리뷰 쿼리
  const { data: reviews = [] } = useQuery({
    queryKey: ['feed-reviews', filter],
    queryFn: () => {
      const publicReviews = mockReviews.filter(review => review.isPublic)
      
      const sorted = [...publicReviews].sort((a, b) => {
        switch (filter) {
          case 'popular':
            return b.likes - a.likes
          case 'recent':
          default:
            return b.createdAt.getTime() - a.createdAt.getTime()
        }
      })

      return Promise.resolve(sorted)
    },
    staleTime: 60000, // 1분
  })

  // 인기 책 쿼리
  const { data: popularBooks = [] } = useQuery({
    queryKey: ['popular-books'],
    queryFn: () => {
      return Promise.resolve(
        mockBooks
          .filter(book => book.rating && book.rating >= 4)
          .sort((a, b) => (b.rating || 0) - (a.rating || 0))
          .slice(0, 5)
      )
    },
    staleTime: 5 * 60 * 1000,
  })

  // 좋아요 토글 뮤테이션
  const toggleLikeMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      console.log(`리뷰 ${reviewId} 좋아요 토글`)
      return Promise.resolve(reviewId)
    },
    onSuccess: (reviewId) => {
      setLikedReviews(prev => 
        prev.includes(reviewId) 
          ? prev.filter(id => id !== reviewId)
          : [...prev, reviewId]
      )
      queryClient.invalidateQueries({ queryKey: ['feed-reviews'] })
    },
  })

  // 북마크 뮤테이션
  const bookmarkMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      console.log(`리뷰 ${reviewId} 북마크`)
      return Promise.resolve(reviewId)
    },
    onSuccess: () => {
      alert('북마크에 추가되었습니다!')
    },
  })

  const getBookTitle = (bookId: string) => {
    const book = mockBooks.find(b => b.id === bookId)
    return book ? book.title : '알 수 없는 책'
  }

  const toggleLike = (reviewId: string) => {
    toggleLikeMutation.mutate(reviewId)
  }

  const bookmarkReview = (reviewId: string) => {
    bookmarkMutation.mutate(reviewId)
  }

  return (
    <div className="mx-auto">
      <div className="flex flex-col xl:flex-row gap-8 lg:gap-12 pb-10">
        <div className="flex-1">
          <section className="text-center py-16 px-8 bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 rounded-3xl border border-orange-200/50 shadow-xl mb-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-gradient-to-r from-orange-600 via-red-500 to-orange-600 bg-clip-text leading-tight">
              📖 독서 피드
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              다른 독서가들의 감상을 둘러보세요
            </p>
          </section>

          <div className="flex gap-4 mb-8">
            <button 
              className={`px-6 py-3 rounded-2xl font-medium transition-all duration-200 border-0 ${
                filter === 'recent' 
                  ? 'text-white shadow-lg' 
                  : 'text-orange-700 hover:bg-orange-100'
              }`}
              onClick={() => setFilter('recent')}
              style={{ backgroundColor: filter === 'recent' ? '#ea580c' : 'rgba(254, 215, 170, 0.3)' }}
            >
              최신순
            </button>
            <button 
              className={`px-6 py-3 rounded-2xl font-medium transition-all duration-200 border-0 ${
                filter === 'popular' 
                  ? 'text-white shadow-lg' 
                  : 'text-orange-700 hover:bg-orange-100'
              }`}
              onClick={() => setFilter('popular')}
              style={{ backgroundColor: filter === 'popular' ? '#ea580c' : 'rgba(254, 215, 170, 0.3)' }}
            >
              인기순
            </button>
          </div>

          <div className="space-y-6">
            {reviews.map(review => {
              const isLiked = likedReviews.includes(review.id)
              const actualLikes = review.likes + (isLiked ? 1 : 0)
              const isMyReview = review.userId === currentUser.id

              return (
                <div key={review.id} className="bg-white/90 p-5 md:p-6 rounded-2xl shadow-lg shadow-slate-200/50 border border-primary-100/20 hover:shadow-xl hover:shadow-slate-300/50 transition-all duration-300 animate-fade-in">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl md:text-3xl">
                        {review.userName === currentUser.name ? currentUser.avatar : '📚'}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-primary-700 text-sm md:text-base">
                            {review.userName}
                          </span>
                          {isMyReview && (
                            <span className="px-2 py-1 rounded-lg bg-primary-100 text-primary-700 text-xs font-medium">
                              나
                            </span>
                          )}
                        </div>
                        <span className="text-xs md:text-sm text-slate-500">
                          {review.createdAt.toLocaleDateString('ko-KR')}
                        </span>
                      </div>
                    </div>
                    <div className="text-amber-500 text-sm md:text-base">
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </div>
                  </div>

                  <div className="mb-5">
                    <h3 className="font-bold text-primary-700 text-base md:text-lg mb-3 leading-tight">
                      {getBookTitle(review.bookId)}
                    </h3>
                    <p className="text-slate-700 leading-relaxed text-sm md:text-base mb-4">
                      {review.content}
                    </p>

                    {review.memorableQuotes && review.memorableQuotes.length > 0 && (
                      <div className="bg-primary-50/50 p-4 md:p-5 rounded-xl border border-primary-100/30">
                        <h4 className="font-semibold text-primary-700 mb-3 text-sm md:text-base">
                          기억에 남는 문장
                        </h4>
                        <div className="space-y-3">
                          {review.memorableQuotes.map((quote, index) => (
                            <blockquote key={index} className="border-l-4 border-primary-300 pl-4 text-slate-600 italic text-sm md:text-base leading-relaxed">
                              "{quote}"
                            </blockquote>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3 md:gap-4 pt-4 border-t border-primary-100/30">
                    <button 
                      className={`flex items-center gap-1 px-3 py-2 rounded-lg font-medium transition-all duration-200 text-sm ${
                        isLiked 
                          ? 'text-red-600 bg-red-50 hover:bg-red-100' 
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-700'
                      }`}
                      onClick={() => toggleLike(review.id)}
                      disabled={toggleLikeMutation.isPending}
                    >
                      ❤️ {actualLikes}
                    </button>
                    <button 
                      className="flex items-center gap-1 px-3 py-2 rounded-lg font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-700 transition-all duration-200 text-sm"
                      onClick={() => bookmarkReview(review.id)}
                      disabled={bookmarkMutation.isPending}
                    >
                      🔖 북마크
                    </button>
                    <button className="flex items-center gap-1 px-3 py-2 rounded-lg font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-700 transition-all duration-200 text-sm">
                      📤 공유
                    </button>
                  </div>

                  {review.updatedAt.getTime() !== review.createdAt.getTime() && (
                    <div className="text-xs text-slate-400 mt-3 pt-3 border-t border-slate-100">
                      수정됨 · {review.updatedAt.toLocaleDateString('ko-KR')}
                    </div>
                  )}
                </div>
              )
            })}

            {reviews.length === 0 && (
              <div className="text-center p-12 md:p-16 bg-white/90 rounded-2xl shadow-lg shadow-slate-200/50 border border-primary-100/20">
                <div className="text-6xl md:text-7xl mb-6">📝</div>
                <h3 className="text-xl md:text-2xl font-bold text-primary-700 mb-4">아직 공개된 독후감이 없어요</h3>
                <p className="text-base md:text-lg text-slate-600">첫 번째 독후감을 공개해보세요!</p>
              </div>
            )}
          </div>
        </div>

        <aside className=" xl:flex-shrink-0">
          <div className="bg-white/90 p-5 md:p-6 rounded-2xl shadow-lg shadow-slate-200/50 border border-primary-100/20 sticky top-8">
            <h3 className="text-lg md:text-xl font-bold text-primary-700 mb-5">인기 있는 책</h3>
            <div className="space-y-4">
              {popularBooks.map(book => (
                <div key={book.id} className="p-3 md:p-4 bg-primary-50/50 rounded-xl border border-primary-100/30 hover:bg-primary-50 hover:-translate-y-0.5 transition-all duration-200">
                  <h4 className="font-semibold text-primary-700 text-sm md:text-base leading-tight mb-1">
                    {book.title}
                  </h4>
                  <p className="text-xs md:text-sm text-slate-600 mb-2">{book.author}</p>
                  <div className="text-amber-500 text-xs md:text-sm">
                    {'★'.repeat(book.rating || 0)}{'☆'.repeat(5 - (book.rating || 0))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}