import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/User';
import { Post } from '../models/Post';
import { Comment } from '../models/Comment';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private ROOT_URL = 'https://dummyjson.com';

  constructor(private http: HttpClient) {}

  searchUsers(query: string): Observable<User[]> {
    return this.http
      .get<{ users: User[] }>(`${this.ROOT_URL}/users/search?q=${query}`)
      .pipe(map(res => res.users));
  }

  getPostsByUser(userId: number): Observable<Post[]> {
    return this.http
      .get<{ posts: Post[] }>(`${this.ROOT_URL}/posts/user/${userId}`)
      .pipe(map(res => res.posts));
  }

  getCommentsByPost(postId: number): Observable<Comment[]> {
    return this.http
      .get<{ comments: Comment[] }>(`${this.ROOT_URL}/posts/${postId}/comments`)
      .pipe(map(res => res.comments));
  }
}
