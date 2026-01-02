import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class EventService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:8080/api/events';

    /**
     * Fetch live (active) events from the API and sort by priority
     */
    getLiveEvents(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl).pipe(
            map(data => this.sortByPriority(data))
        );
    }

    /**
     * Archive all active events (soft delete)
     */
    archiveAll(): Observable<any> {
        return this.http.delete(`${this.apiUrl}/clear`);
    }

    /**
     * Post a new event to the system
     */
    reportEvent(event: any): Observable<any> {
        return this.http.post(this.apiUrl, event);
    }

    /**
     * Sort events by priority: CRITICAL > WARNING > STABLE > others
     */
    private sortByPriority(data: any[]): any[] {
        const priority: any = { 'CRITICAL': 0, 'WARNING': 1, 'STABLE': 2 };

        return data.sort((a, b) => {
            // 1. Primary Sort: By Status Priority
            const statusDiff = (priority[a.status] ?? 3) - (priority[b.status] ?? 3);

            if (statusDiff !== 0) {
                return statusDiff;
            }

            // 2. Secondary Sort: By Timestamp (Newest first)
            // We convert the dates to numbers (milliseconds) for comparison
            return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
        });
    }
}
