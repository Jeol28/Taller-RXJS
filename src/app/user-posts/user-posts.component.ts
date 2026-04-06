import { Component, Input } from '@angular/core';
import { PostWithComments } from '../models/Post';

@Component({
  selector: 'app-user-posts',
  templateUrl: './user-posts.component.html',
  styleUrls: ['./user-posts.component.css']
})
export class UserPostsComponent {
  @Input() postsWithComments: PostWithComments[] = [];
}
