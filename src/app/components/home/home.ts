import { Component, OnInit, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize, debounceTime, distinctUntilChanged, startWith } from 'rxjs';
import { FormControl } from '@angular/forms';
  import { PhotoCacheService, PhotoItem } from '../../services/photo-cache.service';

@Component({
  selector:'app-home',
  templateUrl:'./home.html',
  styleUrl:'./home.css',
  standalone:false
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
  searchControl=new FormControl('');
  constructor(private http:HttpClient,private photoCache:PhotoCacheService,private cdr:ChangeDetectorRef){}
  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(startWith(''),debounceTime(200),distinctUntilChanged())
    .subscribe(term=>{
      const query=(term||'').toString().trim().toLowerCase();
      this.filteredPhotos=!query?[...this.photos]:this.photos.filter(p=>p.title.toLowerCase().includes(query))
   this.updatePaginationAndPage(1);
    });
  }
  ngAfterViewInit(): void {
    Promise.resolve().then(()=>this.fetchPhotos());
  }
  fetchPhotos():void{
    this.isLoading=true;
    this.http.get<PhotoItem[]>('https://jsonplaceholder.typicode.com/photos')
    .pipe(finalize(()=>this.isLoading=false))
    .subscribe({
      next:(data)=>{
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

