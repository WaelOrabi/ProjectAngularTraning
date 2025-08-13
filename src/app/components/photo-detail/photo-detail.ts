import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { PhotoCacheService, PhotoItem } from '../../services/photo-cache.service';

@Component({
  selector:'app-photo-detail',
  templateUrl:'./photo-detail.html',
  styleUrl:'./photo-detail.css',
standalone:false
})

export class PhotoDetail implements OnInit {
  photo?: PhotoItem;
  isLoading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private photoCache: PhotoCacheService
  ) {}

  ngOnInit(): void {
    const nav = this.router.getCurrentNavigation();
    const state = (nav && nav.extras && (nav.extras.state as any)) || {};
    if (state.photo) {
      this.photo = state.photo as PhotoItem;
      return;
    }

    const id = Number(this.route.snapshot.paramMap.get('id'));
    const cached = this.photoCache.getById(id);
    if (!this.photo && cached) {
      this.photo = cached;
      return;
    }
    if (!id) {
      this.router.navigateByUrl('/');
      return;
    }
    this.fetchPhoto(id);
  }


  fetchPhoto(id: number): void {
    this.isLoading = true;
    this.http.get<PhotoItem>(`https://jsonplaceholder.typicode.com/photos/${id}`).subscribe({
      next: (data) => {
        this.photo = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load photo';
        this.isLoading = false;
      }
    });
  }

  onImgError(event: Event): void {
    const el = event.target as HTMLImageElement;
    if (!this.photo) return;
    el.src = `https://picsum.photos/seed/${this.photo.id}/600/400`;
  }

  back(): void {
    this.router.navigateByUrl('/');
  }
}


