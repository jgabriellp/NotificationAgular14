import { Component, OnInit } from '@angular/core';
import { NotificationsService } from 'src/app/services/notifications.service';

export interface Notification {
  id: number;
  title: string;
  message: string;
  createdAt: Date;
  isRead: boolean;
}

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent implements OnInit {
  notifications: Notification[] = [];
  loading = false;
  filter: 'all' | 'unread' = 'all';

  constructor(
    private notificationsService: NotificationsService
  ) { }

  ngOnInit(): void {
    this.carregarNotificacoes();
  }

  carregarNotificacoes() {
    this.loading = true;
    this.notificationsService.getNotifications().subscribe({
      next: (response: any) => {
        this.notifications = response;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  getunreadNotifications(): Notification[] {
    return this.notifications.filter(n => !n.isRead);
  }

  get filteredNotifications(): Notification[] {
    if (this.filter === 'unread') {
      return this.getunreadNotifications();
    }
    return this.notifications;
  }

  get unreadCount(): number {
    return this.getunreadNotifications().length;
  }

  markAsread(notificationId: number) {
    this.notificationsService.markAsread(notificationId).subscribe({
      next: () => {
        this.carregarNotificacoes();
      }
    });
  }

  markAllAsRead(): void {
    const unreadNotifications = this.notifications.filter(n => !n.isRead);
    unreadNotifications.forEach(n => {
      this.notificationsService.markAsread(n.id).subscribe();
    });
    this.carregarNotificacoes();
  }

  deleteNotification(notificationId: number, event?: Event) {
    if (event) event.stopPropagation();
    this.notificationsService.deleteNotification(notificationId).subscribe({
      next: () => {
        this.carregarNotificacoes();
      }
    });
  }

  formatDate(date: Date): string {
    const now = new Date();
    const notificationDate = new Date(date);
    const diffMs = now.getTime() - notificationDate.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Agora mesmo';
    if (diffMins < 60) return `${diffMins} min atrás`;
    if (diffHours < 24) return `${diffHours}h atrás`;
    if (diffDays < 7) return `${diffDays} dia(s) atrás`;

    return notificationDate.toLocaleDateString('pt-BR');
  }
}
