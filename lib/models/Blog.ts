export interface BlogPost {
  _id?: string
  title: string
  content: string
  summary?: string
  excerpt: string
  featuredImage: string
  tags: string[]
  category: string
  status: "draft" | "published"
  featured: boolean
  likes: number
  views: number
  readTime: number
  publishedAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Comment {
  _id?: string
  postId: string
  name: string
  email: string
  content: string
  approved: boolean
  createdAt: Date
}

export interface Like {
  _id?: string
  postId: string
  ipAddress: string
  createdAt: Date
}

export interface CreateBlogData {
  title: string
  content: string
  summary?: string
  excerpt: string
  featuredImage: string
  tags: string[]
  category: string
  status?: "draft" | "published"
  featured?: boolean
  readTime?: number
}

export interface CreateCommentData {
  postId: string
  name: string
  email: string
  content: string
}
