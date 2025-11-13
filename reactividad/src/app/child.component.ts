import { Component, computed, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostsService } from './services/posts.service';

@Component({
  standalone: true,
  selector: 'app-child',
  imports: [CommonModule],
  template: `
    <h2>Posts (jsonplaceholder)</h2>

    @for (post of posts(); track post.id) {
      <article>
        <h3>{{ post.title }}</h3>
        <p>{{ post.body }}</p>
      </article>
    }

    <p>Total posts: {{ count() }}</p>
  `
})
export class ChildComponent {
  private postsService = inject(PostsService);
  posts = this.postsService.postsSignal;
  count = computed(() => this.posts().length);

  _effect = effect(() => {
    console.log('Posts count changed:', this.count());
  });
}
