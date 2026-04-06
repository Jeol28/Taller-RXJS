import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EMPTY, forkJoin } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';
import { User } from './models/User';
import { Post, PostWithComments } from './models/Post';
import { Comment } from './models/Comment';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  ROOT_URL = 'https://dummyjson.com';
  title = 'Taller RXJS';

  txtUser: string = '';
  searchedUsername: string = '';
  usuario: User | null = null;
  postsWithComments: PostWithComments[] = [];
  notFound: boolean = false;
  loading: boolean = false;

  constructor(private http: HttpClient) {}

  searchUser(): void {
    const query = this.txtUser.trim();
    if (!query) return;
    this.searchedUsername = query;

    this.loading = true;
    this.notFound = false;
    this.usuario = null;
    this.postsWithComments = [];

    this.http.get<{ users: User[] }>(`${this.ROOT_URL}/users/search?q=${query}`)
      .pipe(
        switchMap(res => {
          const found = res.users.find(
            u => u.username.toLowerCase() === query.toLowerCase()
          );

          if (!found) {
            this.notFound = true;
            this.loading = false;
            return EMPTY;
          }

          this.usuario = found;
          return this.http.get<{ posts: Post[] }>(`${this.ROOT_URL}/posts/user/${found.id}`);
        }),
        switchMap(postsRes => {
          if (!postsRes.posts || postsRes.posts.length === 0) {
            return forkJoin([]);
          }

          const requests = postsRes.posts.map(post =>
            this.http.get<{ comments: Comment[] }>(`${this.ROOT_URL}/posts/${post.id}/comments`).pipe(
              map(commentsRes => ({ post, comments: commentsRes.comments } as PostWithComments))
            )
          );

          return forkJoin(requests);
        })
      )
      .subscribe({
        next: (pwc: PostWithComments[]) => {
          this.postsWithComments = pwc;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.notFound = true;
        }
      });
  }
}
