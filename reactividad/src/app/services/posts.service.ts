import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class PostsService {
  private http = inject(HttpClient);
  postsSignal = toSignal(
    this.http.get('https://jsonplaceholder.typicode.com/posts').pipe(
      map((r: any) => r as Array<any>)
    ),
    { initialValue: [] as any[] }
  );
}
