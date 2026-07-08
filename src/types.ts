export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  role: string;
  twitter?: string;
  github?: string;
}

export interface Comment {
  id: string;
  articleId: string;
  authorName: string;
  authorEmail: string;
  content: string;
  createdAt: string;
}

export interface BlogTable {
  headers: string[];
  rows: string[][];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  excerpt: string;
  contentMarkdown?: string; // Standard or custom markdown
  author: Author;
  publishDate: string;
  updatedDate: string;
  readingTime: number; // in minutes
  viewCount: number;
  commentCount: number;
  featuredImage: string;
  featured: boolean;
  trending: boolean;
  editorsPick: boolean;
  mostRead: boolean;
  isTutorial: boolean;
  
  // Custom content sections for rich, beautiful details page rendering
  introduction: string;
  toc: { id: string; text: string }[];
  sections: {
    id: string;
    title: string;
    paragraphs: string[];
    hasList?: boolean;
    listItems?: string[];
    listType?: "bullet" | "number";
    codeBlock?: {
      language: string;
      code: string;
    };
    tipBox?: string;
    warningBox?: string;
    infoBox?: string;
    table?: BlogTable;
  }[];
  infographic?: {
    title: string;
    data: { label: string; value: number; color?: string }[];
    type: "bar" | "stats";
  };
  faq: FAQItem[];
  conclusion: string;
  cta: {
    title: string;
    description: string;
    buttonText: string;
    link: string;
  };
}

export type PageType = 
  | 'home' 
  | 'listing' 
  | 'details' 
  | 'author' 
  | 'category' 
  | 'tag' 
  | 'about' 
  | 'contact' 
  | 'privacy' 
  | 'terms'
  | 'bookmarks'
  | 'tools'
  | '404';

export interface AppState {
  currentPage: PageType;
  selectedArticleId: string | null;
  selectedAuthorId: string | null;
  selectedCategory: string | null;
  selectedTag: string | null;
  searchQuery: string;
  sortBy: 'newest' | 'oldest' | 'most_viewed' | 'most_popular' | 'recently_updated' | 'reading_time';
  bookmarks: string[]; // List of article IDs
  darkMode: boolean;
  currentPageNumber: number;
}
