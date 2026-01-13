import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { BookStatus } from '../../types/Book'
import { mockBooks, mockStats } from '../../data/mockData'
import { Select } from '../../components/ui/select'

export const Route = createFileRoute('/library')({
  component: LibraryPage,
})

function LibraryPage() {
  const [activeTab, setActiveTab] = useState<BookStatus | 'all'>('all')
  const [sortBy, setSortBy] = useState<'date' | 'title' | 'rating'>('date')

  const queryClient = useQueryClient()

  // 통계 쿼리
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: () => Promise.resolve(mockStats),
    staleTime: 5 * 60 * 1000,
  })

  // 라이브러리 책들 쿼리
  const { data: books = [] } = useQuery({
    queryKey: ['library-books', activeTab, sortBy],
    queryFn: () => {
      let filtered = mockBooks.filter(book =>
        activeTab === 'all' || book.status === activeTab
      )

      const sorted = [...filtered].sort((a, b) => {
        switch (sortBy) {
          case 'title':
            return a.title.localeCompare(b.title, 'ko')
          case 'rating':
            return (b.rating || 0) - (a.rating || 0)
          case 'date':
          default:
            return b.addedDate.getTime() - a.addedDate.getTime()
        }
      })

      return Promise.resolve(sorted)
    },
    staleTime: 2 * 60 * 1000,
  })

  // 책 상태 업데이트 뮤테이션
  const updateBookMutation = useMutation({
    mutationFn: async ({ bookId, newStatus }: { bookId: string, newStatus: BookStatus }) => {
      console.log(`책 ${bookId} 상태를 ${newStatus}로 변경`)
      return Promise.resolve({ bookId, newStatus })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['library-books'] })
      queryClient.invalidateQueries({ queryKey: ['stats'] })
    },
  })

  // 책 삭제 뮤테이션
  const deleteBookMutation = useMutation({
    mutationFn: async (bookId: string) => {
      console.log(`책 ${bookId} 삭제`)
      return Promise.resolve(bookId)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['library-books'] })
      queryClient.invalidateQueries({ queryKey: ['stats'] })
    },
  })

  const getStatusClass = (status: BookStatus) => {
    switch (status) {
      case 'completed': return 'bg-green-500 text-white'
      case 'reading': return 'bg-blue-500 text-white'
      case 'want-to-read': return 'bg-amber-500 text-white'
      default: return 'bg-slate-500 text-white'
    }
  }

  const getStatusText = (status: BookStatus) => {
    switch (status) {
      case 'completed': return '완독'
      case 'reading': return '읽는 중'
      case 'want-to-read': return '읽고 싶은 책'
      default: return status
    }
  }

  const updateBookStatus = (bookId: string, newStatus: BookStatus) => {
    updateBookMutation.mutate({ bookId, newStatus })
  }

  const deleteBook = (bookId: string) => {
    if (window.confirm('정말로 이 책을 삭제하시겠습니까?')) {
      deleteBookMutation.mutate(bookId)
    }
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-2xl text-orange-600">📚 로딩중...</div>
      </div>
    )
  }

  return (
    <div className="mx-auto space-y-8 lg:space-y-12">
      <section className="text-center py-16 px-8 bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 rounded-3xl border border-orange-200/50 shadow-xl mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-gradient-to-r from-orange-600 via-red-500 to-orange-600 bg-clip-text leading-tight">
          📚 내 서재
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          나만의 독서 기록을 관리해보세요
        </p>
      </section>
      <section>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8 xl:gap-10">
          <div className="bg-white p-6 rounded-2xl text-center shadow-md border border-orange-100 hover:shadow-lg transition-shadow duration-200">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              {stats.totalBooks}
            </div>
            <div className="text-sm font-medium text-gray-700">
              총 책
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl text-center shadow-md border border-green-100 hover:shadow-lg transition-shadow duration-200">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {stats.completedBooks}
            </div>
            <div className="text-sm font-medium text-gray-700">
              완독
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl text-center shadow-md border border-blue-100 hover:shadow-lg transition-shadow duration-200">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {stats.currentlyReading}
            </div>
            <div className="text-sm font-medium text-gray-700">
              읽는 중
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl text-center shadow-md border border-amber-100 hover:shadow-lg transition-shadow duration-200">
            <div className="text-3xl font-bold text-amber-600 mb-2">
              {stats.wantToRead}
            </div>
            <div className="text-sm font-medium text-gray-700">
              읽고 싶은 책
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl text-center shadow-md border border-orange-100 hover:shadow-lg transition-shadow duration-200 col-span-2 lg:col-span-1">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              {stats.averageRating.toFixed(1)}
            </div>
            <div className="text-sm font-medium text-gray-700">
              평균 별점
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
        <div className="flex flex-wrap gap-3">
          <button
            className={`px-6 py-3 rounded-2xl font-medium transition-all duration-200 border-0 ${activeTab === 'all'
                ? 'text-white shadow-lg'
                : 'text-orange-700 hover:bg-orange-100'
              }`}
            onClick={() => setActiveTab('all')}
            style={{ backgroundColor: activeTab === 'all' ? '#ea580c' : 'rgba(254, 215, 170, 0.3)' }}
          >
            전체 ({stats.totalBooks})
          </button>
          <button
            className={`px-6 py-3 rounded-2xl font-medium transition-all duration-200 border-0 ${activeTab === 'completed'
                ? 'text-white shadow-lg'
                : 'text-green-700 hover:bg-green-100'
              }`}
            onClick={() => setActiveTab('completed')}
            style={{ backgroundColor: activeTab === 'completed' ? '#22c55e' : 'rgba(220, 252, 231, 0.8)' }}
          >
            완독 ({stats.completedBooks})
          </button>
          <button
            className={`px-6 py-3 rounded-2xl font-medium transition-all duration-200 border-0 ${activeTab === 'reading'
                ? 'text-white shadow-lg'
                : 'text-blue-700 hover:bg-blue-100'
              }`}
            onClick={() => setActiveTab('reading')}
            style={{ backgroundColor: activeTab === 'reading' ? '#3b82f6' : 'rgba(219, 234, 254, 0.8)' }}
          >
            읽는 중 ({stats.currentlyReading})
          </button>
          <button
            className={`px-6 py-3 rounded-2xl font-medium transition-all duration-200 border-0 ${activeTab === 'want-to-read'
                ? 'text-white shadow-lg'
                : 'text-amber-700 hover:bg-amber-100'
              }`}
            onClick={() => setActiveTab('want-to-read')}
            style={{ backgroundColor: activeTab === 'want-to-read' ? '#f59e0b' : 'rgba(254, 243, 199, 0.8)' }}
          >
            읽고 싶은 책 ({stats.wantToRead})
          </button>
        </div>

        <div className="flex items-center gap-3 lg:ml-auto">
          <label className="text-sm font-medium text-gray-700">정렬:</label>
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date' | 'title' | 'rating')}
            className="w-32 h-9 px-3 py-1 text-sm rounded-xl border-orange-200"
          >
            <option value="date">추가 날짜</option>
            <option value="title">제목</option>
            <option value="rating">별점</option>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 lg:gap-8 xl:gap-10">
        {books.map(book => (
          <div key={book.id} className="bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-200 overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${getStatusClass(book.status)}`}>
                  {getStatusText(book.status)}
                </span>
                <div className="flex items-center gap-2">
                  <Select
                    value={book.status}
                    onChange={(e) => updateBookStatus(book.id, e.target.value as BookStatus)}
                    disabled={updateBookMutation.isPending}
                    className="w-24 h-7 px-2 py-0 text-xs rounded-lg border-gray-300"
                  >
                    <option value="want-to-read">읽고 싶은 책</option>
                    <option value="reading">읽는 중</option>
                    <option value="completed">완독</option>
                  </Select>
                  <button
                    className="p-1 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
                    onClick={() => deleteBook(book.id)}
                    disabled={deleteBookMutation.isPending}
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <h3 className="font-bold text-gray-800 text-lg leading-tight mb-2">
                {book.title}
              </h3>
              <p className="text-gray-600 mb-1">{book.author}</p>
              <p className="text-gray-500 text-sm mb-3">{book.publisher}</p>

              {book.rating && (
                <div className="flex items-center gap-2 mb-3">
                  <div className="text-yellow-500">
                    {'★'.repeat(book.rating)}{'☆'.repeat(5 - book.rating)}
                  </div>
                  <span className="text-xs text-gray-500">({book.rating}/5)</span>
                </div>
              )}

              <div className="space-y-1 text-xs text-gray-500">
                {book.startDate && (
                  <div className="flex justify-between">
                    <span>시작:</span>
                    <span>{book.startDate.toLocaleDateString('ko-KR')}</span>
                  </div>
                )}
                {book.completedDate && (
                  <div className="flex justify-between">
                    <span>완료:</span>
                    <span>{book.completedDate.toLocaleDateString('ko-KR')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>추가:</span>
                  <span>{book.addedDate.toLocaleDateString('ko-KR')}</span>
                </div>
              </div>
            </div>

            {book.status === 'completed' && (
              <div className="p-5 bg-orange-50">
                <Link
                  to="/review"
                  search={{ bookId: book.id }}
                  className="block w-full px-4 py-2 text-center text-white font-medium rounded-xl transform hover:scale-105 transition-all duration-200 border-0"
                  style={{ backgroundColor: '#ea580c' }}
                >
                  독후감 작성
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>

      {books.length === 0 && (
        <div className="text-center p-12 md:p-16 bg-white/90 rounded-2xl shadow-lg shadow-slate-200/50 border border-primary-100/20">
          <div className="text-6xl md:text-7xl mb-6">📚</div>
          <h3 className="text-xl md:text-2xl font-bold text-primary-700 mb-4">아직 등록된 책이 없어요</h3>
          <p className="text-base md:text-lg text-slate-600 mb-8">첫 번째 책을 등록해보세요!</p>
          <Link
            to="/search"
            className="inline-block px-8 py-4 rounded-xl font-semibold text-white bg-primary-gradient shadow-lg shadow-primary-500/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-200 text-base md:text-lg"
          >
            책 검색하기
          </Link>
        </div>
      )}
    </div>
  )
}