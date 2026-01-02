import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface PageResponse {
  content: any[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.scss']
})
export class HistoryComponent implements OnInit {
  archivedEvents = signal<any[]>([]);
  currentPage = signal<number>(0);
  totalPages = signal<number>(0);
  totalElements = signal<number>(0);
  pageSize = 10;
  searchSource = signal<string>('');

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadArchived();
  }

  loadArchived(): void {
    const params: any = {
      page: this.currentPage().toString(),
      size: this.pageSize.toString()
    };
    
    const sourceFilter = this.searchSource().trim();
    if (sourceFilter) {
      params.source = sourceFilter;
    }

    this.http.get<PageResponse>('http://localhost:8080/api/events/archive', { params })
      .subscribe((data: PageResponse) => {
        this.archivedEvents.set(data.content);
        this.totalPages.set(data.totalPages);
        this.totalElements.set(data.totalElements);
      });
  }

  onSearchChange(value: string): void {
    this.searchSource.set(value);
    this.currentPage.set(0); // Reset to first page on search
    this.loadArchived();
  }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages()) {
      this.currentPage.set(page);
      this.loadArchived();
    }
  }

  nextPage(): void {
    this.goToPage(this.currentPage() + 1);
  }

  previousPage(): void {
    this.goToPage(this.currentPage() - 1);
  }

  get pageNumbers(): number[] {
    const total = this.totalPages();
    const current = this.currentPage();
    const delta = 2; // Show 2 pages before and after current
    const range: number[] = [];
    
    for (let i = Math.max(0, current - delta); i <= Math.min(total - 1, current + delta); i++) {
      range.push(i);
    }
    
    return range;
  }
}
