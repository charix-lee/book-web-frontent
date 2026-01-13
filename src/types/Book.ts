export type BookStatus = 'want-to-read' | 'reading' | 'completed';

export interface Book {
  id: string;
  title: string;
  author: string;
  publisher: string;
  rating?: number;
  status: BookStatus;
  startDate?: Date;
  completedDate?: Date;
  addedDate: Date;
}

export interface BookReview {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  rating: number;
  content: string;
  memorableQuotes?: string[];
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
  likes: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  level: number;
  bio?: string;
  joinDate: Date;
  favoriteGenres?: string[];
  readingGoal?: number;
}

export interface ReadingStats {
  totalBooks: number;
  completedBooks: number;
  currentlyReading: number;
  wantToRead: number;
  averageRating: number;
  booksThisMonth: number;
  booksThisYear: number;
}