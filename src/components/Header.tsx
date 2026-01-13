import { Link } from '@tanstack/react-router'
import { BookOpen, LibraryBig, Search } from 'lucide-react'

export function Header() {
  return (
    <nav className="w-full max-w-[700px] h-[100px] bg-white backdrop-blur-2xl border-b border-orange-200/30 shadow-lg fixed top-0">
      <div className="mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
        <Link 
          to="/" 
          className="flex items-center gap-3 hover:scale-105 transition-all duration-300 border-0 group"
          style={{ backgroundColor: 'transparent' }}
        >
          <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2.5 rounded-xl shadow-lg group-hover:shadow-orange-300/50 transition-all duration-300">
            <span className="text-white text-xl font-bold">📚</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-orange-600 via-red-500 to-orange-600 bg-clip-text text-transparent">
              북로그
            </span>
            <span className="text-xs text-gray-500 font-medium hidden sm:block">
              Your Reading Journey
            </span>
          </div>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="flex items-center gap-1 bg-white/90 p-2 rounded-3xl">
          <Link 
            to="/search"
            className="group flex items-center gap-3 px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-gray-600! hover:text-orange-600 hover:bg-orange-50 hover:shadow-lg hover:-translate-y-0.5 relative overflow-hidden"
            activeOptions={{ exact: false }}
            activeProps={{ 
              className: "bg-gradient-to-br from-orange-500 via-orange-600 to-red-500 text-white shadow-xl relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300" 
            }}
          >
            <Search className="w-4 h-4" />
            <span className="relative z-10">책 검색</span>
          </Link>
          <Link 
            to="/library"
            className="group flex items-center gap-3 px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-gray-600! hover:text-orange-600 hover:bg-orange-50 hover:shadow-lg hover:-translate-y-0.5 relative overflow-hidden"
            activeOptions={{ exact: false }}
            activeProps={{ 
              className: "bg-gradient-to-br from-orange-500 via-orange-600 to-red-500 text-white shadow-xl relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300" 
            }}
          >
            <BookOpen className="w-4 h-4" />
            <span className="relative z-10">내 서재</span>
          </Link>
          <Link 
            to="/feed"
            className="group flex items-center gap-3 px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-gray-600! hover:text-orange-600 hover:bg-orange-50 hover:shadow-lg hover:-translate-y-0.5 relative overflow-hidden"
            activeOptions={{ exact: false }}
            activeProps={{ 
              className: "bg-gradient-to-br from-orange-500 via-orange-600 to-red-500 text-white shadow-xl relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300" 
            }}
          >
            <LibraryBig className="w-4 h-4" />
            <span className="relative z-10">피드</span>
          </Link>
        </div>

        {/* User Profile */}
        <Link to="/profile" className="flex items-center gap-3 hover:scale-105 transition-all duration-300 group">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-orange-300/50 transition-all duration-300">
            <span className="text-white font-bold text-lg">👤</span>
          </div>
          <div className="">
            <div className="text-sm font-semibold text-gray-800 group-hover:text-orange-600">독서가</div>
            <div className="text-xs text-gray-500">Level 3</div>
          </div>
        </Link>
      
      </div>
    </nav>
  )
}