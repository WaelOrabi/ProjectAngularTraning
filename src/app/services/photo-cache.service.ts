import { Injectable } from '@angular/core';

export interface PhotoItem {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

@Injectable({ providedIn: 'root' })
export class PhotoCacheService {
  private photos: PhotoItem[] = [];

  setPhotos(items: PhotoItem[]): void {
    this.photos = items || [];
  }

  getPhotos(): PhotoItem[] {
    return this.photos;
  }

  getById(id: number): PhotoItem | undefined {
    return this.photos.find(p => p.id === id);
  }
}


