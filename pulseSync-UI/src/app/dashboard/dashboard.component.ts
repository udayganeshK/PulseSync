import { Component, signal, inject, OnInit, OnDestroy, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventService } from '../services/event.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, OnDestroy {
  private eventService = inject(EventService);
  private intervalId: any;
  
  events = signal<any[]>([]);
  successMessage = signal<string | null>(null);

  // Reactive derived state: automatically detects critical status
  hasCriticalEvents = computed(() => 
    this.events().some((event: any) => event.status === 'CRITICAL')
  );

  ngOnInit() {
    this.refreshData();
    this.intervalId = setInterval(() => this.refreshData(), 5000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  refreshData() {
    this.eventService.getLiveEvents().subscribe((data: any[]) => {
      this.events.set(data);
    });
  }

  refresh() {
    console.log('Refreshing system events...');
    this.refreshData();
  }

  clearAll() {
    if (confirm('Archive all current events? They will be removed from the dashboard but preserved in the database.')) {
      this.eventService.archiveAll().subscribe({
        next: (response: any) => {
          const count = response.archivedCount || this.events().length;
          this.successMessage.set(`✅ Archived ${count} event(s) successfully`);
          this.refreshData();
          setTimeout(() => this.successMessage.set(null), 3000);
        },
        error: (err: any) => {
          console.error('Error archiving events:', err);
          this.successMessage.set('❌ Failed to archive events');
          setTimeout(() => this.successMessage.set(null), 3000);
        }
      });
    }
  }
}
