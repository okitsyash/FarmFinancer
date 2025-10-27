export interface AdminLog {
    userId: number;
    username: string;
    email: string;
    role: string;
    action: string;
    timestamp: string; // Keep as string for raw data, will be formatted in the grid
  }