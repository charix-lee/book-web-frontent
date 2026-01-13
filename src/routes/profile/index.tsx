import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { currentUser, mockStats, mockReviews, mockBooks } from '../../data/mockData'
import { Input } from '../../components/ui/input'
import { Textarea } from '../../components/ui/textarea'

export const Route = createFileRoute('/profile')({
  component: ProfilePage,
})

function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'stats' | 'reviews' | 'settings'>('overview')
  const [editForm, setEditForm] = useState({
    name: currentUser.name,
    email: currentUser.email || '',
    bio: currentUser.bio || '',
    readingGoal: currentUser.readingGoal || 24,
    favoriteGenres: currentUser.favoriteGenres || []
  })

  // 사용자 통계
  const { data: stats } = useQuery({
    queryKey: ['user-stats'],
    queryFn: () => Promise.resolve(mockStats),
    staleTime: 5 * 60 * 1000,
  })

  // 사용자 리뷰
  const { data: userReviews } = useQuery({
    queryKey: ['user-reviews'],
    queryFn: () => Promise.resolve(
      mockReviews.filter(review => review.userId === currentUser.id)
    ),
    staleTime: 2 * 60 * 1000,
  })

  // 사용자 독서 목록
  const { data: readingList } = useQuery({
    queryKey: ['reading-list'],
    queryFn: () => Promise.resolve(mockBooks.slice(0, 6)),
    staleTime: 5 * 60 * 1000,
  })

  const handleSave = () => {
    console.log('프로필 저장:', editForm)
    setIsEditing(false)
    alert('프로필이 저장되었습니다!')
  }

  if (!stats || !userReviews || !readingList) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-3xl font-bold text-gradient-primary animate-bounce-gentle">👤 로딩중...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12">
        
        {/* 프로필 커버 & 기본 정보 */}
        <div className="relative bg-gradient-to-r from-orange-400 via-red-500 to-orange-600 rounded-3xl p-8 lg:p-12 mb-8 shadow-2xl overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-4 h-4 bg-white/10 rounded-full"></div>
            <div className="absolute top-20 right-20 w-6 h-6 bg-white/10 rounded-full"></div>
            <div className="absolute bottom-20 left-1/4 w-3 h-3 bg-white/10 rounded-full"></div>
            <div className="absolute bottom-10 right-1/3 w-5 h-5 bg-white/10 rounded-full"></div>
            <div className="absolute top-1/3 left-1/2 w-2 h-2 bg-white/10 rounded-full"></div>
          </div>
          
          <div className="relative flex flex-col lg:flex-row items-center gap-8">
            {/* 프로필 이미지 */}
            <div className="relative group">
              <div className="w-32 h-32 lg:w-40 lg:h-40 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center shadow-2xl border-4 border-white/30 group-hover:scale-105 transition-all duration-300">
                <span className="text-6xl lg:text-7xl">{currentUser.avatar || '👤'}</span>
              </div>
              <button className="absolute bottom-2 right-2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300">
                <span className="text-lg">📷</span>
              </button>
            </div>

            {/* 기본 정보 */}
            <div className="flex-1 text-center lg:text-left text-white">
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                <h1 className="text-4xl lg:text-5xl font-black">{currentUser.name}</h1>
                <button 
                  onClick={() => setIsEditing(!isEditing)}
                  className="px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full font-semibold hover:bg-white/30 transition-all duration-300 flex items-center gap-2"
                >
                  <span>✏️</span>
                  {isEditing ? '취소' : '편집'}
                </button>
              </div>
              
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                <div className="px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full">
                  <span className="font-bold">Level {currentUser.level}</span>
                </div>
                <div className="px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full">
                  <span className="font-bold">{currentUser.joinDate.toLocaleDateString('ko-KR')} 가입</span>
                </div>
              </div>
              
              <p className="text-lg lg:text-xl opacity-90 max-w-2xl">
                {currentUser.bio || '아직 소개글이 없습니다.'}
              </p>
              
              <div className="flex items-center justify-center lg:justify-start gap-2 mt-4">
                <span className="text-sm opacity-80">📧</span>
                <span className="text-sm opacity-80">{currentUser.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 탭 네비게이션 */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 mb-8">
          <div className="flex overflow-x-auto">
            {[
              { id: 'overview', name: '📊 개요', icon: '📊' },
              { id: 'stats', name: '📈 통계', icon: '📈' },
              { id: 'reviews', name: '✍️ 독후감', icon: '✍️' },
              { id: 'settings', name: '⚙️ 설정', icon: '⚙️' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 min-w-fit px-6 py-4 font-semibold transition-all duration-300 border-b-2 ${
                  activeTab === tab.id
                    ? 'text-orange-600 border-orange-600 bg-orange-50'
                    : 'text-gray-600 border-transparent hover:text-orange-500 hover:bg-orange-50/50'
                }`}
              >
                <span className="text-xl mr-2">{tab.icon}</span>
                {tab.name.split(' ')[1]}
              </button>
            ))}
          </div>
        </div>

        {/* 탭 컨텐츠 */}
        <div className="space-y-8">
          {/* 개요 탭 */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* 읽기 목표 진행률 */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                  <span>🎯</span>
                  올해 읽기 목표
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-700">
                      {stats.completedBooks} / {currentUser.readingGoal || 24}권
                    </span>
                    <span className="text-lg font-bold text-orange-600">
                      {Math.round((stats.completedBooks / (currentUser.readingGoal || 24)) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-gradient-to-r from-orange-400 to-red-500 h-4 rounded-full transition-all duration-1000"
                      style={{ width: `${Math.min((stats.completedBooks / (currentUser.readingGoal || 24)) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* 선호 장르 */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                  <span>💕</span>
                  선호 장르
                </h3>
                <div className="flex flex-wrap gap-3">
                  {(currentUser.favoriteGenres || []).map((genre, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-800 rounded-full font-semibold border border-orange-200"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>

              {/* 최근 활동 */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                  <span>📝</span>
                  최근 독후감
                </h3>
                {userReviews.length > 0 ? (
                  <div className="reviews-grid">
                    {userReviews.slice(0, 2).map(review => (
                      <div key={review.id} className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-100">
                        <div className="flex justify-between items-center mb-4">
                          <span className="font-bold text-gray-800">
                            {mockBooks.find(book => book.id === review.bookId)?.title}
                          </span>
                          <div className="text-yellow-500">
                            {'⭐'.repeat(review.rating)}
                          </div>
                        </div>
                        <p className="text-gray-700 line-clamp-3">
                          {review.content.substring(0, 100)}...
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">아직 작성한 독후감이 없어요</p>
                )}
              </div>
            </div>
          )}

          {/* 통계 탭 */}
          {activeTab === 'stats' && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: '완독한 책', value: stats.completedBooks, icon: '📚', color: 'orange' },
                  { label: '읽는 중', value: stats.currentlyReading, icon: '📖', color: 'blue' },
                  { label: '읽고 싶은 책', value: stats.wantToRead, icon: '🔖', color: 'amber' },
                  { label: '평균 별점', value: stats.averageRating.toFixed(1), icon: '⭐', color: 'purple' }
                ].map((stat, index) => (
                  <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center transform hover:scale-105 transition-all duration-300">
                    <div className="text-4xl mb-3">{stat.icon}</div>
                    <div className={`text-3xl font-bold mb-2 text-${stat.color}-500`}>{stat.value}</div>
                    <div className="text-gray-700 font-semibold">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 독후감 탭 */}
          {activeTab === 'reviews' && (
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">내가 쓴 모든 독후감</h3>
              {userReviews.length > 0 ? (
                <div className="reviews-grid">
                  {userReviews.map(review => (
                    <div key={review.id} className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-100">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-bold text-gray-800">
                          {mockBooks.find(book => book.id === review.bookId)?.title}
                        </span>
                        <div className="text-yellow-500">
                          {'⭐'.repeat(review.rating)}
                        </div>
                      </div>
                      <p className="text-gray-700 line-clamp-4 mb-4">{review.content}</p>
                      <div className="flex justify-between items-center text-sm text-gray-500">
                        <span>❤️ {review.likes}</span>
                        <span>{review.createdAt.toLocaleDateString('ko-KR')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">아직 작성한 독후감이 없어요</p>
              )}
            </div>
          )}

          {/* 설정 탭 */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-8">프로필 설정</h3>
              
              <div className="space-y-6 max-w-2xl">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">이름</label>
                  <Input
                    value={editForm.name}
                    onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="이름을 입력하세요"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">이메일</label>
                  <Input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="이메일을 입력하세요"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">소개</label>
                  <Textarea
                    value={editForm.bio}
                    onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                    placeholder="자신을 소개해주세요..."
                    rows={4}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">올해 읽기 목표 (권)</label>
                  <Input
                    type="number"
                    value={editForm.readingGoal}
                    onChange={(e) => setEditForm(prev => ({ ...prev, readingGoal: parseInt(e.target.value) || 0 }))}
                    placeholder="올해 읽고 싶은 책의 수"
                  />
                </div>
                
                <div className="flex gap-4 pt-6">
                  <button
                    onClick={handleSave}
                    className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold rounded-xl hover:scale-105 transition-all duration-300 shadow-lg"
                  >
                    저장하기
                  </button>
                  <button
                    onClick={() => setEditForm({
                      name: currentUser.name,
                      email: currentUser.email || '',
                      bio: currentUser.bio || '',
                      readingGoal: currentUser.readingGoal || 24,
                      favoriteGenres: currentUser.favoriteGenres || []
                    })}
                    className="px-8 py-3 bg-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-300 transition-all duration-300"
                  >
                    초기화
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}