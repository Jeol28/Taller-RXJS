import { Comment } from './Comment';

export interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export interface PostWithComments {
  post: Post;
  comments: Comment[];
}
