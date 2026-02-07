export interface ForumPost {
  id: string;
  userId: string;
  title: string;
  content: string;
  createdAt: any;
}

export interface ForumReply {
  id: string;
  postId: string;
  userId: string;
  content: string;
  createdAt: any;
}

export interface UserProfile {
    id: string;
    username: string;
    email: string;
}

export interface Image {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  imageId: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  location: { lat: number; lng: number };
}
