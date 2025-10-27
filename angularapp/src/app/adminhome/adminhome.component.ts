import { Component, AfterViewInit } from '@angular/core';
import { AdminLog } from '../models/admin-log';
import { AdminLogService } from '../services/admin-log.service';

@Component({
  selector: 'app-adminhome',
  templateUrl: './adminhome.component.html',
  styleUrls: ['./adminhome.component.css']
})

export class AdminhomeComponent implements AfterViewInit {
  isLoading = true;
  recentLogs: AdminLog[] = [];

  ngAfterViewInit(): void {
    this.animateCounters();
    this.loadRecentLogs();
  }

  constructor(private adminLog : AdminLogService){}

  loadRecentLogs(): void {
    this.isLoading = true;
    this.adminLog.getAllLogs().subscribe({
      next: (allLogs) => {
        // Sort logs by timestamp in descending order (newest first)
        const sortedLogs = allLogs.sort((a, b) => 
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
        
        // Take the top 3 most recent logs
        this.recentLogs = sortedLogs.slice(0, 12);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching recent logs:', err);
        // Even if there's an error, stop the loading indicator
        this.isLoading = false; 
      }
    });
  }
  getTimeAgo(timestamp: string): string {
    const now = new Date();
    const past = new Date(timestamp);
    const seconds = Math.floor((now.getTime() - past.getTime()) / 1000);

    let interval = seconds / 31536000; // years
    if (interval > 1) {
      return Math.floor(interval) + " years ago";
    }
    interval = seconds / 2592000; // months
    if (interval > 1) {
      return Math.floor(interval) + " months ago";
    }
    interval = seconds / 86400; // days
    if (interval > 1) {
      return Math.floor(interval) + " days ago";
    }
    interval = seconds / 3600; // hours
    if (interval > 1) {
      return Math.floor(interval) + " hours ago";
    }
    interval = seconds / 60; // minutes
    if (interval > 1) {
      return Math.floor(interval) + " mins ago";
    }
    return Math.floor(seconds) + " seconds ago";
  }

  animateCounters(): void {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the number, the faster the count
    counters.forEach(counter => {
      const updateCount = () => {
        // '+' converts string to number
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerHTML;
        // Calculate the increment
        const inc = Math.ceil(target / speed);
        if (count < target) {
          counter.innerHTML = (count + inc).toString();
          setTimeout(updateCount, 10);
        } else {
          counter.innerHTML = target.toString();
        }
      };
      updateCount();
    });
  }
}