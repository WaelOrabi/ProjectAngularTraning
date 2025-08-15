 import { Component, OnInit, AfterViewInit, ChangeDetectorRef, inject } from '@angular/core';
 import { HttpClient } from '@angular/common/http';
import { finalize, debounceTime, distinctUntilChanged, startWith } from 'rxjs';
 import { FormControl, ReactiveFormsModule } from '@angular/forms';
 import { PhotoCacheService, PhotoItem } from '../../services/photo-cache.service';
 import { CommonModule } from '@angular/common';
 import { RouterLink } from '@angular/router';

@Component({
  selector:'app-home',
  templateUrl:'./home.html',
  styleUrl:'./home.css',
  standalone:true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink]
})
export  class Home implements OnInit,AfterViewInit{
  photos:PhotoItem[]=[];
  filteredPhotos:PhotoItem[]=[];
  pagedPhotos:PhotoItem[]=[];
  isLoading=false;
  errorMessage='';
  currentPage=1;
  pageSize=20;
  totalPages=1;
  searchControl = new FormControl<string>('');
  private http = inject(HttpClient);
  private photoCache = inject(PhotoCacheService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(startWith(''), debounceTime(200), distinctUntilChanged())
      .subscribe((term: string | null) => {
        const query = (term || '').toString().trim().toLowerCase();
        this.filteredPhotos = !query ? [...this.photos] : this.photos.filter((p: PhotoItem) => p.title.toLowerCase().includes(query))
        this.updatePaginationAndPage(1);
      });
  }

  ngAfterViewInit(): void {
    Promise.resolve().then(() => this.fetchPhotos());
  }

  fetchPhotos(): void {
    this.isLoading = true;
    this.isLoading=true;
    this.http.get<PhotoItem[]>('/api/photos')
    .pipe(finalize(()=>this.isLoading=false))
    .subscribe({
      next:(data: PhotoItem[])=>{
        this.photos = data.map(p => ({
          ...p,
          thumbnailUrl: `https://picsum.photos/seed/${p.id}/150/150`,
          url: `https://picsum.photos/seed/${p.id}/600/400`
        }));
        this.photoCache.setPhotos(this.photos);
        this.filteredPhotos=[...this.photos];
        this.updatePaginationAndPage(1);
        this.cdr.detectChanges();
      },
      error:()=>{
        this.errorMessage='Failed to load photos';
        this.cdr.detectChanges();
      }
    })
  }
  setPage(page:number):void{
    if(page<1 || page>this.totalPages)return;
    this.currentPage=page;
    const start=(page-1)*this.pageSize;
    const end=start+this.pageSize;
    this.pagedPhotos=this.filteredPhotos.slice(start,end)
  }
  nextPage(): void { this.setPage(this.currentPage + 1); }
  prevPage(): void { this.setPage(this.currentPage - 1); }
 
  onImgError(event: Event, photo: PhotoItem): void {
    const el = event.target as HTMLImageElement;
    el.src = `https://picsum.photos/seed/${photo.id}/150/150`;
  }

  private updatePaginationAndPage(page: number): void {
    const pages = Math.ceil(this.filteredPhotos.length / this.pageSize);
    this.totalPages = Math.max(1, pages);
    this.setPage(page);
  }
}

