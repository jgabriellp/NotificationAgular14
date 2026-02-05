import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationsService {
  private http = inject(HttpClient);
  private readonly API_URL = 'https://localhost:7163/api/Notification';

  constructor() { }

  getNotifications() {
    return this.http.get(`${this.API_URL}`);
  }

  markAsread(notificationId: number) {
    return this.http.get(`${this.API_URL}/${notificationId}`);
  }

  deleteNotification(notificationId: number) {
    return this.http.delete(`${this.API_URL}/${notificationId}`);
  }
}
