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
