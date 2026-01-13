import type { Book, BookReview, User, ReadingStats } from '../types/Book';

export const mockUsers: User[] = [
  { 
    id: '1', 
    name: '김독서', 
    email: 'kimdokseo@email.com',
    avatar: '📚', 
    level: 3,
    bio: '책과 함께하는 따뜻한 일상을 사랑하는 독서가입니다. 다양한 장르를 탐험하며 새로운 세계를 만나고 있어요.',
    joinDate: new Date('2024-01-15'),
    favoriteGenres: ['자기계발', '소설', '심리학'],
    readingGoal: 24
  },
  { 
    id: '2', 
    name: '이책벌레', 
    email: 'bookworm@email.com',
    avatar: '🐛', 
    level: 5,
    bio: '하루 종일 책만 읽고 싶은 책벌레입니다.',
    joinDate: new Date('2023-08-20'),
    favoriteGenres: ['문학', '철학', '역사'],
    readingGoal: 50
  },
  { 
    id: '3', 
    name: '박문학', 
    email: 'literature@email.com',
    avatar: '✍️', 
    level: 2,
    bio: '글쓰기를 사랑하는 문학도입니다.',
    joinDate: new Date('2024-03-10'),
    favoriteGenres: ['문학', '시'],
    readingGoal: 18
  },
  { 
    id: '4', 
    name: '최리더', 
    email: 'reader@email.com',
    avatar: '👓', 
    level: 4,
    bio: '지식을 추구하는 열정적인 독서가입니다.',
    joinDate: new Date('2023-12-05'),
    favoriteGenres: ['경제', '과학', '기술'],
    readingGoal: 36
  },
  { 
    id: '5', 
    name: '한페이지', 
    email: 'onepage@email.com',
    avatar: '📖', 
    level: 1,
    bio: '독서 초보자이지만 열심히 배워나가고 있어요!',
    joinDate: new Date('2024-10-01'),
    favoriteGenres: ['에세이', '자기계발'],
    readingGoal: 12
  }
];

export const mockBooks: Book[] = [
  {
    id: '1',
    title: '멘탈의 연금술',
    author: '보도 섀퍼',
    publisher: '토네이도',
    rating: 4,
    status: 'completed',
    startDate: new Date('2024-10-01'),
    completedDate: new Date('2024-10-15'),
    addedDate: new Date('2024-09-28')
  },
  {
    id: '2',
    title: '데일 카네기 인간관계론',
    author: '데일 카네기',
    publisher: '현대지성',
    rating: 5,
    status: 'completed',
    startDate: new Date('2024-09-10'),
    completedDate: new Date('2024-09-25'),
    addedDate: new Date('2024-09-05')
  },
  {
    id: '3',
    title: '아토믹 해빗',
    author: '제임스 클리어',
    publisher: '비즈니스북스',
    rating: 5,
    status: 'reading',
    startDate: new Date('2024-11-01'),
    addedDate: new Date('2024-10-28')
  },
  {
    id: '4',
    title: '사피엔스',
    author: '유발 하라리',
    publisher: '김영사',
    status: 'want-to-read',
    addedDate: new Date('2024-11-10')
  },
  {
    id: '5',
    title: '미드나잇 라이브러리',
    author: '매트 헤이그',
    publisher: '인플루엔셜',
    rating: 4,
    status: 'completed',
    startDate: new Date('2024-08-15'),
    completedDate: new Date('2024-08-25'),
    addedDate: new Date('2024-08-10')
  },
  {
    id: '6',
    title: '클린 코드',
    author: '로버트 C. 마틴',
    publisher: '인사이트',
    status: 'want-to-read',
    addedDate: new Date('2024-11-15')
  },
  {
    id: '7',
    title: '1984',
    author: '조지 오웰',
    publisher: '민음사',
    rating: 5,
    status: 'completed',
    startDate: new Date('2024-07-01'),
    completedDate: new Date('2024-07-20'),
    addedDate: new Date('2024-06-25')
  }
];

export const mockReviews: BookReview[] = [
  {
    id: '1',
    bookId: '1',
    userId: '1',
    userName: '김독서',
    rating: 4,
    content: '멘탈을 강화하는 데 정말 도움이 되는 책이었습니다. 특히 부정적인 생각을 긍정적으로 바꾸는 방법이 실용적이어서 좋았어요.',
    memorableQuotes: ['우리의 생각이 우리의 현실을 만든다', '실패는 배움의 기회일 뿐이다'],
    isPublic: true,
    createdAt: new Date('2024-10-16'),
    updatedAt: new Date('2024-10-16'),
    likes: 12
  },
  {
    id: '2',
    bookId: '2',
    userId: '2',
    userName: '이책벌레',
    rating: 5,
    content: '인간관계의 바이블이라고 할 수 있는 책입니다. 오래된 책이지만 지금도 충분히 적용할 수 있는 지혜가 가득해요.',
    memorableQuotes: ['사람들은 자신의 이름만큼 달콤한 소리는 없다', '상대방의 관심사에 진심으로 관심을 가져라'],
    isPublic: true,
    createdAt: new Date('2024-09-26'),
    updatedAt: new Date('2024-09-26'),
    likes: 24
  },
  {
    id: '3',
    bookId: '5',
    userId: '3',
    userName: '박문학',
    rating: 4,
    content: '인생의 무수한 가능성에 대해 생각해보게 하는 따뜻한 소설이었습니다. 후회와 선택에 대한 깊은 성찰을 할 수 있었어요.',
    memorableQuotes: ['모든 삶은 무한한 가능성으로 가득하다', '후회는 과거에 머물지만, 희망은 미래로 향한다'],
    isPublic: true,
    createdAt: new Date('2024-08-26'),
    updatedAt: new Date('2024-08-26'),
    likes: 18
  },
  {
    id: '4',
    bookId: '7',
    userId: '4',
    userName: '최리더',
    rating: 5,
    content: '현재의 디지털 시대를 예견한 듯한 오웰의 통찰력이 놀랍습니다. 자유와 진실의 소중함을 다시 한 번 깨닫게 해주는 작품이에요.',
    memorableQuotes: ['자유는 2+2=4라고 말할 수 있는 자유이다', '과거를 지배하는 자가 미래를 지배한다'],
    isPublic: true,
    createdAt: new Date('2024-07-21'),
    updatedAt: new Date('2024-07-21'),
    likes: 31
  },
  {
    id: '5',
    bookId: '3',
    userId: '1',
    userName: '김독서',
    rating: 5,
    content: '아직 읽는 중이지만 정말 실용적인 습관 형성 가이드입니다. 작은 변화가 큰 차이를 만든다는 것을 실감하고 있어요.',
    memorableQuotes: ['1% 더 나아지는 것을 목표로 하라'],
    isPublic: false,
    createdAt: new Date('2024-11-05'),
    updatedAt: new Date('2024-11-10'),
    likes: 8
  }
];

export const mockStats: ReadingStats = {
  totalBooks: 7,
  completedBooks: 4,
  currentlyReading: 1,
  wantToRead: 2,
  averageRating: 4.5,
  booksThisMonth: 1,
  booksThisYear: 7
};

// 현재 로그인한 사용자 (예시)
export const currentUser = mockUsers[0];