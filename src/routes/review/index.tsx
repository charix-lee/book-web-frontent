import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { mockBooks, mockReviews, currentUser } from '../../data/mockData'
import type { BookReview } from '../../types/Book'
import { Textarea } from '../../components/ui/textarea'
import { Input } from '../../components/ui/input'
import { Checkbox } from '../../components/ui/checkbox'

type ReviewSearchParams = {
  bookId?: string
}

export const Route = createFileRoute('/review')({
  component: ReviewPage,
  validateSearch: (search: Record<string, unknown>): ReviewSearchParams => {
    return {
      bookId: typeof search.bookId === 'string' ? search.bookId : undefined,
    }
  },
})

function ReviewPage() {
  const { bookId } = Route.useSearch()
  const queryClient = useQueryClient()

  const [review, setReview] = useState({
    content: '',
    rating: 5,
    memorableQuotes: [''],
    isPublic: false,
  })

  // 선택된 책 정보
  const selectedBook = bookId ? mockBooks.find(book => book.id === bookId) : null

  // 기존 리뷰 확인
  const { data: existingReview } = useQuery({
    queryKey: ['review', bookId],
    queryFn: () => {
      if (!bookId) return null
      const existing = mockReviews.find(r => r.bookId === bookId && r.userId === currentUser.id)
      return existing || null
    },
    enabled: !!bookId,
  })

  // 리뷰 저장 뮤테이션
  const saveReviewMutation = useMutation({
    mutationFn: async (reviewData: typeof review & { bookId: string }) => {
      console.log('독후감 저장:', reviewData)
      return Promise.resolve(reviewData)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feed-reviews'] })
      queryClient.invalidateQueries({ queryKey: ['recent-reviews'] })
      alert('독후감이 저장되었습니다!')
      setReview({
        content: '',
        rating: 5,
        memorableQuotes: [''],
        isPublic: false,
      })
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedBook) {
      alert('책을 선택해주세요.')
      return
    }
    if (!review.content.trim()) {
      alert('독후감 내용을 작성해주세요.')
      return
    }

    saveReviewMutation.mutate({
      ...review,
      bookId: selectedBook.id,
    })
  }

  const addQuoteField = () => {
    setReview(prev => ({
      ...prev,
      memorableQuotes: [...prev.memorableQuotes, '']
    }))
  }

  const updateQuote = (index: number, value: string) => {
    setReview(prev => ({
      ...prev,
      memorableQuotes: prev.memorableQuotes.map((quote, i) => 
        i === index ? value : quote
      )
    }))
  }

  const removeQuote = (index: number) => {
    setReview(prev => ({
      ...prev,
      memorableQuotes: prev.memorableQuotes.filter((_, i) => i !== index)
    }))
  }

  return (
    <div className="max-w-4xl mx-auto">
      <section className="text-center py-12 px-8 bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl border border-orange-100 mb-8">
        <h1 className="text-4xl font-bold mb-4 text-transparent bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text">
          ✍️ 독후감 작성
        </h1>
        <p className="text-lg text-gray-700">
          읽은 책에 대한 생각과 감상을 기록해보세요
        </p>
      </section>

      {selectedBook ? (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {/* 책 정보 헤더 */}
          <div className="bg-orange-50 p-6 border-b border-orange-100">
            <div className="flex items-center gap-4">
              <div className="text-4xl">📖</div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{selectedBook.title}</h2>
                <p className="text-gray-600">{selectedBook.author}</p>
                <p className="text-sm text-gray-500">{selectedBook.publisher}</p>
              </div>
            </div>
          </div>

          {/* 리뷰 폼 */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* 별점 */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                별점 *
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    className="text-3xl transition-colors duration-200 border-0"
                    style={{ backgroundColor: 'transparent' }}
                    onClick={() => setReview(prev => ({ ...prev, rating: star }))}
                  >
                    {star <= review.rating ? '⭐' : '☆'}
                  </button>
                ))}
              </div>
            </div>

            {/* 독후감 내용 */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                독후감 *
              </label>
              <Textarea
                value={review.content}
                onChange={(e) => setReview(prev => ({ ...prev, content: e.target.value }))}
                placeholder="이 책을 읽고 느낀 점, 인상 깊었던 부분, 배운 점 등을 자유롭게 작성해주세요..."
                className="w-full h-64 px-4 py-3 rounded-xl border-gray-300"
                required
              />
            </div>

            {/* 기억에 남는 문장 */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-lg font-semibold text-gray-800">
                  기억에 남는 문장 (선택사항)
                </label>
                <button
                  type="button"
                  className="px-4 py-2 text-orange-700 rounded-lg font-medium transition-all duration-200 border-0 hover:bg-orange-100"
                  style={{ backgroundColor: 'rgba(254, 215, 170, 0.3)' }}
                  onClick={addQuoteField}
                >
                  + 추가
                </button>
              </div>
              <div className="space-y-3">
                {review.memorableQuotes.map((quote, index) => (
                  <div key={index} className="flex gap-3">
                    <Textarea
                      value={quote}
                      onChange={(e) => updateQuote(index, e.target.value)}
                      placeholder="기억에 남는 문장을 입력해주세요..."
                      className="flex-1 px-4 py-3 rounded-xl border-gray-300"
                      rows={2}
                    />
                    {review.memorableQuotes.length > 1 && (
                      <button
                        type="button"
                        className="px-3 py-2 text-red-500 rounded-lg hover:bg-red-50 transition-colors duration-200 border-0"
                        style={{ backgroundColor: 'transparent' }}
                        onClick={() => removeQuote(index)}
                      >
                        🗑️
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 공개 설정 */}
            <div className="flex items-center gap-3">
              <Checkbox
                id="isPublic"
                checked={review.isPublic}
                onChange={(e) => setReview(prev => ({ ...prev, isPublic: e.target.checked }))}
                className="w-5 h-5"
              />
              <label htmlFor="isPublic" className="text-lg font-medium text-gray-700">
                다른 사용자에게 공개
              </label>
            </div>

            {/* 저장 버튼 */}
            <div className="flex gap-4 pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={saveReviewMutation.isPending}
                className="flex-1 px-6 py-4 text-white font-bold rounded-xl transform hover:scale-105 transition-all duration-200 border-0 disabled:opacity-50"
                style={{ backgroundColor: '#ea580c' }}
              >
                {saveReviewMutation.isPending ? '저장중...' : '독후감 저장'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="text-center p-16 bg-white rounded-2xl shadow-lg border border-gray-100">
          <div className="text-6xl mb-6">📚</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            독후감을 작성할 책을 선택해주세요
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            내 서재에서 완독한 책을 선택하여 독후감을 작성할 수 있습니다.
          </p>
        </div>
      )}
    </div>
  )
}