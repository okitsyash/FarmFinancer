import { Component, OnInit } from '@angular/core';
import { AdminLogService } from '../../services/admin-log.service';
import { AdminLog } from 'src/app/models/admin-log';

@Component({
  selector: 'app-admin-log',
  templateUrl: './admin-log.component.html',
  styleUrls: ['./admin-log.component.css']
})
export class AdminLogComponent implements OnInit {

  isLoading = true;
  errorMessage: string | null = null;
  
  // Holds the original, unfiltered list of logs from the server
  private allLogs: AdminLog[] = [];
  
  // Holds the data currently displayed in the table (after sorting/filtering)
  public displayedLogs: AdminLog[] = [];

  // Sorting state
  public sortColumn: keyof AdminLog | '' = 'timestamp';
  public sortDirection: 'asc' | 'desc' = 'desc';

  constructor(private logService: AdminLogService) {}

  ngOnInit(): void {
    this.fetchLogs();
  }

  fetchLogs(): void {
    this.isLoading = true;
    this.errorMessage = null;
    
    this.logService.getAllLogs().subscribe({
      next: data => {
        this.allLogs = data;
        this.displayedLogs = data;
        this.sortData(); // Apply initial sort
        this.isLoading = false;
      },
      error: err => {
        console.error('Error fetching logs:', err);
        this.errorMessage = 'Failed to load admin logs. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  // Handles filtering the log data based on user input
  onFilter(event: Event): void {
    const searchTerm = (event.target as HTMLInputElement).value.toLowerCase();

    if (!searchTerm) {
      this.displayedLogs = [...this.allLogs];
    } else {
      this.displayedLogs = this.allLogs.filter(log => 
        log.username.toLowerCase().includes(searchTerm) ||
        log.email.toLowerCase().includes(searchTerm) ||
        log.role.toLowerCase().includes(searchTerm) ||
        log.action.toLowerCase().includes(searchTerm)
      );
    }
    this.sortData(); // Re-apply sorting after filtering
  }

  // Handles changing the sort column and direction
  onSort(column: keyof AdminLog): void {
    if (this.sortColumn === column) {
      // If same column, reverse direction
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      // If new column, set it and default to ascending
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.sortData();
  }

  // The core sorting logic
  private sortData(): void {
    if (!this.sortColumn) return;

    this.displayedLogs.sort((a, b) => {
      const valA = a[this.sortColumn];
      const valB = b[this.sortColumn];

      if (valA < valB) {
        return this.sortDirection === 'asc' ? -1 : 1;
      }
      if (valA > valB) {
        return this.sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }
}
