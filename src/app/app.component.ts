import { Component } from '@angular/core';
import { EMPTY, forkJoin, of } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';
import { User } from './models/User';
import { PostWithComments } from './models/Post';
import { UserService } from './services/user.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  title = 'Taller RXJS';

  txtUser: string = '';
  searchedUsername: string = '';
  usuario: User | null = null;
  postsWithComments: PostWithComments[] = [];
  notFound: boolean = false;
  loading: boolean = false;

  constructor(private userService: UserService) {}

  searchUser(): void {
    const query = this.txtUser.trim();

    if (!query) {
      this.searchedUsername = '';
      this.usuario = null;
      this.postsWithComments = [];
      this.notFound = false;
      this.loading = false;
      return;
    }

    this.searchedUsername = query;

    this.loading = true;
    this.notFound = false;
    this.usuario = null;
    this.postsWithComments = [];

    this.userService.searchUsers(query)
      .pipe(
        switchMap(users => {
          const found = users.find(
            u => u.username.toLowerCase() === query.toLowerCase()
          );

          if (!found) {
            this.notFound = true;
            this.loading = false;
            return EMPTY;
          }

          this.usuario = found;
          return this.userService.getPostsByUser(found.id);
        }),
        switchMap(posts => {
          if (!posts || posts.length === 0) {
            return of([]);
          }

          const requests = posts.map(post =>
            this.userService.getCommentsByPost(post.id).pipe(
              map(comments => ({ post, comments } as PostWithComments))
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
