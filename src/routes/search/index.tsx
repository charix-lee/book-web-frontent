import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Book, BookStatus } from '../../types/Book'
import { mockBooks } from '../../data/mockData'
import { Input } from '../../components/ui/input'
import { Select } from '../../components/ui/select'
import { Button } from '../../components/ui/button'

export const Route = createFileRoute('/search')({
  component: SearchPage,
})

function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    publisher: '',
    status: 'want-to-read' as BookStatus
  })

  const queryClient = useQueryClient()

  // 검색 결과 쿼리
  const { data: searchResults = [] } = useQuery({
    queryKey: ['search-books', searchQuery],
    queryFn: () => {
      if (!searchQuery.trim()) return []
      return Promise.resolve(
        mockBooks.filter(book =>
          book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          book.author.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    },
    enabled: !!searchQuery.trim(),
    staleTime: 30000, // 30초
  })

  // 책 추가 뮤테이션
  const addBookMutation = useMutation({
    mutationFn: async (bookData: typeof newBook) => {
      // 실제로는 API 호출
      console.log('새 책 추가:', bookData)
      return Promise.resolve(bookData)
    },
    onSuccess: () => {
      setNewBook({ title: '', author: '', publisher: '', status: 'want-to-read' })
      setShowAddForm(false)
      // 관련 쿼리 무효화
      queryClient.invalidateQueries({ queryKey: ['stats'] })
      alert('책이 성공적으로 추가되었습니다!')
    },
  })

  // 라이브러리에 추가 뮤테이션
  const addToLibraryMutation = useMutation({
    mutationFn: async ({ book, status }: { book: Book, status: BookStatus }) => {
      console.log(`${book.title}을(를) ${status} 상태로 추가`)
      return Promise.resolve({ book, status })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stats'] })
      queryClient.invalidateQueries({ queryKey: ['library-books'] })
      alert('책이 내 서재에 추가되었습니다!')
    },
  })

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault()
    addBookMutation.mutate(newBook)
  }

  const addToLibrary = (book: Book, status: BookStatus) => {
    addToLibraryMutation.mutate({ book, status })
  }

  return (
    <div className="mx-auto space-y-8 lg:space-y-12">
      <section className="text-center py-16 px-8 bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 rounded-3xl border border-orange-200/50 shadow-xl mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-gradient-to-r from-orange-600 via-red-500 to-orange-600 bg-clip-text leading-tight">
          📖 책 검색 및 등록
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          읽고 싶은 책을 검색하거나 직접 등록해보세요
        </p>
      </section>

      <div className="space-y-8">
        <div className="flex gap-4">
          <Input
            type="text"
            placeholder="책 제목이나 저자로 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-[#f59e0b]"
            disabled={addBookMutation.isPending}
            size="lg"
          >
            {addBookMutation.isPending ? '등록중...' : '직접 등록'}
          </Button>
        </div>

        {showAddForm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-lg shadow-2xl animate-fade-in">
              <h3 className="text-xl md:text-2xl font-bold text-primary-700 mb-6">새 책 등록</h3>
              <form onSubmit={handleAddBook} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-primary-700 mb-2">제목 *</label>
                  <Input
                    type="text"
                    value={newBook.title}
                    onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                    required
                    className="w-full h-11 px-4 text-sm md:text-base rounded-xl border-primary-200/50 bg-white/90"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary-700 mb-2">저자 *</label>
                  <Input
                    type="text"
                    value={newBook.author}
                    onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                    required
                    className="w-full h-11 px-4 text-sm md:text-base rounded-xl border-primary-200/50 bg-white/90"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary-700 mb-2">출판사</label>
                  <Input
                    type="text"
                    value={newBook.publisher}
                    onChange={(e) => setNewBook({ ...newBook, publisher: e.target.value })}
                    className="w-full h-11 px-4 text-sm md:text-base rounded-xl border-primary-200/50 bg-white/90"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary-700 mb-2">상태</label>
                  <Select
                    value={newBook.status}
                    onChange={(e) => setNewBook({ ...newBook, status: e.target.value as BookStatus })}
                    className="w-full h-11 px-4 text-sm md:text-base rounded-xl border-primary-200/50 bg-white/90"
                  >
                    <option value="want-to-read">읽고 싶은 책</option>
                    <option value="reading">읽는 중</option>
                    <option value="completed">읽은 책</option>
                  </Select>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={addBookMutation.isPending}
                    className="flex-1 px-6 py-3 rounded-xl font-semibold text-white bg-primary-gradient shadow-lg shadow-primary-500/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-200 text-sm md:text-base disabled:opacity-50"
                  >
                    {addBookMutation.isPending ? '등록중...' : '등록하기'}
                  </button>
                  <button
                    type="button"
                    className="flex-1 px-6 py-3 rounded-xl font-semibold text-primary-700 bg-primary-100/50 border border-primary-200 hover:bg-primary-100 hover:-translate-y-1 transition-all duration-200 text-sm md:text-base"
                    onClick={() => setShowAddForm(false)}
                  >
                    취소
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {searchQuery && (
          <div className="space-y-4 lg:space-y-6">
            <h3 className="text-xl md:text-2xl font-bold text-primary-700">
              검색 결과 ({searchResults.length}개)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 lg:gap-8 xl:gap-10">
              {searchResults.map(book => (
                <div key={book.id} className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-200">
                  <div className="mb-5">
                    <h4 className="font-bold text-gray-800 text-lg mb-2">
                      {book.title}
                    </h4>
                    <p className="text-gray-600 mb-1">
                      저자: {book.author}
                    </p>
                    <p className="text-gray-500 text-sm">
                      출판사: {book.publisher}
                    </p>
                    {book.rating && (
                      <div className="text-yellow-500 mt-2">
                        {'★'.repeat(book.rating)}{'☆'.repeat(5 - book.rating)}
                      </div>
                    )}
                  </div>
                  <div className="space-y-3">
                    <button
                      className="w-full px-4 py-3 text-white font-medium rounded-xl transform hover:scale-105 transition-all duration-200 border-0"
                      onClick={() => addToLibrary(book, 'want-to-read')}
                      disabled={addToLibraryMutation.isPending}
                      style={{ backgroundColor: '#ea580c' }}
                    >
                      읽고 싶은 책
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        className="px-3 py-2 text-blue-700 rounded-lg hover:bg-blue-200 transition-all duration-200 text-sm border-0"
                        onClick={() => addToLibrary(book, 'reading')}
                        disabled={addToLibraryMutation.isPending}
                        style={{ backgroundColor: '#dbeafe' }}
                      >
                        읽는 중
                      </button>
                      <button
                        className="px-3 py-2 text-green-700 rounded-lg hover:bg-green-200 transition-all duration-200 text-sm border-0"
                        onClick={() => addToLibrary(book, 'completed')}
                        disabled={addToLibraryMutation.isPending}
                        style={{ backgroundColor: '#dcfce7' }}
                      >
                        읽은 책
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {searchQuery && searchResults.length === 0 && (
          <div className="text-center p-8 md:p-12 bg-white/90 rounded-2xl shadow-lg shadow-slate-200/50 border border-primary-100/20">
            <p className="text-lg md:text-xl text-slate-600 mb-6">검색 결과가 없습니다.</p>
            <button
              className="px-6 py-3 md:px-8 md:py-4 rounded-xl font-semibold text-white bg-primary-gradient shadow-lg shadow-primary-500/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-200 text-sm md:text-base"
              onClick={() => setShowAddForm(true)}
            >
              직접 등록하기
            </button>
          </div>
        )}
      </div>
    </div>
  )
}